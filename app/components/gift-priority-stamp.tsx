const priorityLabels = ["", "Highest", "High", "Medium", "Low", "Lowest"];

export function GiftPriorityStamp({ priority }: { priority: number }) {
  return (
    <span className={`gift-priority-stamp gift-priority-stamp-${priority}`} aria-label={`Priority ${priority}: ${priorityLabels[priority]}`}>
      <span>Priority</span>
      <strong>{priority}</strong>
      <em>{priorityLabels[priority]}</em>
    </span>
  );
}
