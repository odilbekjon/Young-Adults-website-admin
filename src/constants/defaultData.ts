export const STORAGE_KEY_DATA = "ya_admin_data_v1";

export const DEFAULT_DATA = {
  users: [
    { id: 1, username: "admin", password: "admin", role: "admin", name: "Admin" },
  ],
  courses: [
    { id: 1, titleUz: "Frontend Bootcamp", duration: "3 oy", price: "1,200,000", students: 120, isActive: true },
  ],
  teachers: [
    { id: 1, name: "Ali Akbarov", positionUz: "Mentor", isActive: true },
  ],
  branches: [
    { id: 1, name: "Toshkent", location: "Olmazor", phone: "+998901234567", isActive: true },
  ],
  events: [],
  countries: [],
  enrollments: [],
  messages: [],
  settings: { siteTitle: "Young Adults" },
};
