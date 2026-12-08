export default function Badge({ status }) {
  const map = {
    Verified:    'badge-verified',
    Unverified:  'badge-unverified',
    Pending:     'badge-pending',
    Rejected:    'badge-rejected',
    Received:    'badge-verified',
    Released:    'badge-verified',
    Completed:   'badge-verified',
    Ongoing:     'badge-pending',
    Upcoming:    'badge-unverified',
    active:      'badge-verified',
    inactive:    'badge-rejected',
  };
  return <span className={map[status] || 'badge-unverified'}>{status}</span>;
}
