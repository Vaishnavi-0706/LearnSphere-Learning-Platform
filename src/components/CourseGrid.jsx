import CourseCard from "./CourseCard";
export default function CourseGrid({ courses, compact = false, onAction, onViewDetails }) {
  const columns = compact ? "xl:grid-cols-3" : "xl:grid-cols-3 2xl:grid-cols-4";
  return (
    <div className={`grid grid-cols-1 gap-5 md:grid-cols-2 ${columns}`}>
      {courses.map((course) => (
        <CourseCard
          key={course.id}
          course={course}
          compact={compact}
          onAction={onAction}
          onViewDetails={onViewDetails}
        />
      ))}
    </div>
  );
}
