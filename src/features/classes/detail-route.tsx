import { ClassDetail } from "./ClassDetail";
import { findClass } from "../../content/classes";
export function Detail({ slug }: { slug?: string }) {
  const profile = slug && findClass(slug);
  return profile ? <ClassDetail key={profile.id} profile={profile} /> : null;
}
