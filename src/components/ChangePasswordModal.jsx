import { useState } from "react";
import { toast } from "react-toastify";
import api from "../api/axios";
import Spinner from "./Spinner";

const PASSWORD_RULES = [
  { test: (v) => v.length >= 8, label: "At least 8 characters" },
  { test: (v) => /[a-z]/.test(v), label: "A lowercase letter" },
  { test: (v) => /[A-Z]/.test(v), label: "An uppercase letter" },
  { test: (v) => /[0-9]/.test(v), label: "A number" },
  { test: (v) => /[^a-zA-Z0-9]/.test(v), label: "A special character" },
];

function ChangePasswordModal({ onClose, mandatory = false }) {
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const failedRules = PASSWORD_RULES.filter((rule) => !rule.test(newPassword));

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (failedRules.length > 0) {
      toast.error("New password does not meet the requirements below");
      return;
    }

    if (newPassword !== confirmPassword) {
      toast.error("New password and confirmation do not match");
      return;
    }

    setSubmitting(true);

    try {
      await api.patch("/auth/change-password", {
        currentPassword,
        newPassword,
      });

      const storedUser = JSON.parse(localStorage.getItem("user") || "null");
      if (storedUser) {
        localStorage.setItem(
          "user",
          JSON.stringify({ ...storedUser, mustChangePassword: false })
        );
      }

      toast.success("Password updated successfully");
      onClose();
    } catch (err) {
      toast.error(err.response?.data?.message || "Failed to update password");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="modal-overlay">
      <div className="confirm-modal change-password-modal">
        <h3>Change Password</h3>
        <p>
          {mandatory
            ? "You're using a default password. Set a new one to continue."
            : "Enter your current password and choose a new one."}
        </p>

        <form onSubmit={handleSubmit}>
          <label>Current Password</label>
          <input
            type="password"
            placeholder="Current password"
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            required
          />

          <label>New Password</label>
          <input
            type="password"
            placeholder="New password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            required
          />

          <label>Confirm New Password</label>
          <input
            type="password"
            placeholder="Confirm new password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            required
          />

          <ul className="password-rules">
            {PASSWORD_RULES.map((rule) => (
              <li
                key={rule.label}
                className={rule.test(newPassword) ? "rule-met" : ""}
              >
                {rule.label}
              </li>
            ))}
          </ul>

          <div className="modal-actions">
            {!mandatory && (
              <button type="button" className="secondary-btn" onClick={onClose}>
                Cancel
              </button>
            )}

            <button type="submit" className="primary-btn btn-with-spinner" disabled={submitting}>
              {submitting ? (
                <>
                  <Spinner size="sm" />
                  Updating...
                </>
              ) : (
                "Update Password"
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ChangePasswordModal;
