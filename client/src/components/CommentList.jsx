// CommentList.jsx
export default function CommentList({ comments }) {
  return (
    <div className="mt-2">
      {comments.map(c => (
        <div key={c._id} className="text-sm text-gray-700 mb-1">
          <span className="font-bold">{c.user.username}: </span>{c.text}
        </div>
      ))}
    </div>
  );
}
