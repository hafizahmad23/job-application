import {
  boolean,
  index,
  integer,
  pgTable,
  serial,
  text,
  timestamp,
  uniqueIndex,
} from "drizzle-orm/pg-core";

export const jobs = pgTable(
  "jobs",
  {
    id: serial("id").primaryKey(),
    title: text("title").notNull(),
    company: text("company").notNull(),
    city: text("city").notNull(),
    province: text("province").notNull(),
    category: text("category").notNull(),
    jobType: text("job_type").notNull(),
    experience: text("experience").notNull(),
    education: text("education").notNull(),
    salaryMin: integer("salary_min").notNull(),
    salaryMax: integer("salary_max").notNull(),
    vacancies: integer("vacancies").notNull().default(1),
    description: text("description").notNull(),
    requirements: text("requirements").notNull(),
    featured: boolean("featured").notNull().default(false),
    deadline: timestamp("deadline").notNull(),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    index("jobs_city_idx").on(t.city),
    index("jobs_category_idx").on(t.category),
    index("jobs_created_idx").on(t.createdAt),
  ],
);

export const payments = pgTable(
  "payments",
  {
    id: serial("id").primaryKey(),
    ref: text("ref").notNull(),
    jobId: integer("job_id").notNull(),
    method: text("method").notNull(),
    senderName: text("sender_name").notNull(),
    senderPhone: text("sender_phone").notNull(),
    txnId: text("txn_id").notNull(),
    amount: integer("amount").notNull(),
    screenshot: text("screenshot"),
    status: text("status").notNull().default("pending"),
    used: boolean("used").notNull().default(false),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("payments_ref_uq").on(t.ref),
    uniqueIndex("payments_txn_uq").on(t.txnId),
  ],
);

export const applications = pgTable(
  "applications",
  {
    id: serial("id").primaryKey(),
    ref: text("ref").notNull(),
    jobId: integer("job_id").notNull(),
    paymentId: integer("payment_id").notNull(),
    fullName: text("full_name").notNull(),
    fatherName: text("father_name").notNull(),
    cnic: text("cnic").notNull(),
    phone: text("phone").notNull(),
    email: text("email"),
    city: text("city").notNull(),
    dob: text("dob").notNull(),
    gender: text("gender").notNull(),
    education: text("education").notNull(),
    experienceYears: integer("experience_years").notNull().default(0),
    expectedSalary: integer("expected_salary"),
    skills: text("skills").notNull(),
    coverNote: text("cover_note"),
    cvLink: text("cv_link"),
    status: text("status").notNull().default("pending"),
    createdAt: timestamp("created_at").notNull().defaultNow(),
  },
  (t) => [
    uniqueIndex("applications_ref_uq").on(t.ref),
    uniqueIndex("applications_payment_uq").on(t.paymentId),
    index("applications_phone_idx").on(t.phone),
  ],
);

export const settings = pgTable("settings", {
  key: text("key").primaryKey(),
  value: text("value").notNull(),
});
