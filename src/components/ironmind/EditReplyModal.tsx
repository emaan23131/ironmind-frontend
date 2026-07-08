import { useEffect, useState } from "react";

type Props = {
  open: boolean;
  email: any;
  onClose: () => void;
  onSave: (subject: string, body: string) => void;
};

export default function EditReplyModal({
  open,
  email,
  onClose,
  onSave,
}: Props) {
  const [subject, setSubject] = useState("");
  const [body, setBody] = useState("");

  useEffect(() => {
    if (email) {
      setSubject(email.replySubject || "");
      setBody(email.replyBody || "");
    }
  }, [email]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60">
      <div className="w-[700px] rounded-xl bg-[#16181d] p-6 border border-gray-700">
        <h2 className="text-xl font-semibold text-white mb-5">
          Edit AI Reply
        </h2>

        <div className="space-y-4">
          <div>
            <label className="text-sm text-gray-300">Subject</label>

            <input
              value={subject}
              onChange={(e) => setSubject(e.target.value)}
              className="mt-2 w-full rounded-md border border-gray-700 bg-[#23262d] px-3 py-2 text-white"
            />
          </div>

          <div>
            <label className="text-sm text-gray-300">Reply</label>

            <textarea
              rows={10}
              value={body}
              onChange={(e) => setBody(e.target.value)}
              className="mt-2 w-full rounded-md border border-gray-700 bg-[#23262d] px-3 py-2 text-white"
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              className="rounded-md border border-gray-600 px-4 py-2 text-white"
            >
              Cancel
            </button>

            <button
              onClick={() => onSave(subject, body)}
              className="rounded-md bg-emerald-500 px-4 py-2 text-black font-semibold"
            >
              Save
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}