import { describe, it, expect, beforeEach } from "vitest";
import { createTestDb, type TestDb } from "~/test/setup";
import * as schema from "~/db/schema";
import { CourseStatus, UserRole } from "~/db/schema";
import { markdown } from "~/lib/text";
import { createLanding } from "../index.server";

let db: TestDb;
let instructorId: number;
let categoryId: number;

// ─── Fixtures ───
// No module writes courses, modules or lessons yet, so rows go in directly.
// Kept in one place so a schema change touches only this block.

let counter = 0;

function addInstructor(name: string) {
  counter += 1;
  return db
    .insert(schema.users)
    .values({
      name,
      email: `instructor-${counter}@example.com`,
      role: UserRole.Instructor,
    })
    .returning()
    .get().id;
}

function addCourse(
  title: string,
  createdAt: string,
  options: { status?: CourseStatus; instructor?: number } = {}
) {
  counter += 1;
  return db
    .insert(schema.courses)
    .values({
      title,
      slug: `course-${counter}`,
      description: `About ${title}`,
      salesCopy: markdown(title),
      instructorId: options.instructor ?? instructorId,
      categoryId,
      status: options.status ?? CourseStatus.Published,
      coverImageUrl: `/covers/${counter}.svg`,
      createdAt,
    })
    .returning()
    .get().id;
}

function addLessons(courseId: number, lessonsPerModule: number[]) {
  lessonsPerModule.forEach((lessonCount, moduleIndex) => {
    const moduleId = db
      .insert(schema.modules)
      .values({
        courseId,
        title: `Module ${moduleIndex}`,
        position: moduleIndex,
      })
      .returning()
      .get().id;
    for (let position = 0; position < lessonCount; position += 1) {
      db.insert(schema.lessons)
        .values({ moduleId, title: `Lesson ${position}`, position })
        .run();
    }
  });
}

function day(n: number) {
  return `2026-01-${String(n).padStart(2, "0")}T00:00:00.000Z`;
}

beforeEach(() => {
  db = createTestDb();
  instructorId = addInstructor("Ada Instructor");
  categoryId = db
    .insert(schema.categories)
    .values({ name: "Programming", slug: "programming" })
    .returning()
    .get().id;
});

function getLanding() {
  return createLanding(db).get();
}

describe("landing page featured courses", () => {
  it("is empty when nothing is published", () => {
    addCourse("Draft", day(1), { status: CourseStatus.Draft });

    expect(getLanding().featuredCourses).toEqual([]);
  });

  it("features the three newest published courses, newest first", () => {
    addCourse("First", day(1));
    addCourse("Second", day(2));
    addCourse("Third", day(3));
    addCourse("Fourth", day(4));

    expect(getLanding().featuredCourses.map((c) => c.title)).toEqual([
      "Fourth",
      "Third",
      "Second",
    ]);
  });

  it("breaks a tie on creation time by the later course", () => {
    addCourse("Earlier id", day(1));
    addCourse("Later id", day(1));

    expect(getLanding().featuredCourses.map((c) => c.title)).toEqual([
      "Later id",
      "Earlier id",
    ]);
  });

  it("leaves out drafts and archived courses however new they are", () => {
    addCourse("Published", day(1));
    addCourse("Draft", day(5), { status: CourseStatus.Draft });
    addCourse("Archived", day(6), { status: CourseStatus.Archived });

    expect(getLanding().featuredCourses.map((c) => c.title)).toEqual([
      "Published",
    ]);
  });

  it("describes each course for its card", () => {
    const id = addCourse("Intro to SQL", day(1));

    expect(getLanding().featuredCourses).toEqual([
      {
        id,
        title: "Intro to SQL",
        slug: expect.stringMatching(/^course-\d+$/),
        description: "About Intro to SQL",
        coverImageUrl: expect.stringMatching(/^\/covers\/\d+\.svg$/),
        instructorName: "Ada Instructor",
        categoryName: "Programming",
        lessonCount: 0,
      },
    ]);
  });

  it("counts every lesson across a course's modules", () => {
    const withLessons = addCourse("With lessons", day(2));
    const other = addCourse("Other", day(1));
    addLessons(withLessons, [2, 3]);
    addLessons(other, [1]);

    const counts = getLanding().featuredCourses.map((c) => [
      c.title,
      c.lessonCount,
    ]);
    expect(counts).toEqual([
      ["With lessons", 5],
      ["Other", 1],
    ]);
  });

  it("counts a module with no lessons as zero", () => {
    const id = addCourse("Empty module", day(1));
    addLessons(id, [0, 2]);

    expect(getLanding().featuredCourses.map((c) => c.lessonCount)).toEqual([2]);
  });
});

describe("landing page stats", () => {
  it("is all zeroes for an empty catalogue", () => {
    expect(getLanding().stats).toEqual({
      courses: 0,
      lessons: 0,
      instructors: 0,
    });
  });

  it("counts only published courses, their lessons and their instructors", () => {
    const otherInstructor = addInstructor("Bo Instructor");
    const draftOnlyInstructor = addInstructor("Cy Drafter");
    const a = addCourse("A", day(1));
    const b = addCourse("B", day(2));
    const c = addCourse("C", day(3), { instructor: otherInstructor });
    const d = addCourse("D", day(4));
    const draft = addCourse("Draft", day(5), {
      status: CourseStatus.Draft,
      instructor: draftOnlyInstructor,
    });
    addLessons(a, [2]);
    addLessons(b, [1, 1]);
    addLessons(c, [3]);
    addLessons(d, [4]);
    addLessons(draft, [10]);

    expect(getLanding().stats).toEqual({
      courses: 4,
      lessons: 11,
      instructors: 2,
    });
  });
});
