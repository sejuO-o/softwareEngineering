import { MdInbox } from 'react-icons/md';

export default function EmptyState({ message = 'No records found.' }) {
  return (
    <div className="flex flex-col items-center justify-center py-16 text-gray-400">
      <MdInbox className="text-5xl mb-3" />
      <p className="text-sm">{message}</p>
    </div>
  );
}
