import { useQueryClient } from "@tanstack/react-query";
import { sendEmailVerification } from "firebase/auth";
import { CircleUserRound } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { authMessage } from "@/features/auth/authErrors";
import { useAuth } from "@/features/auth/useAuth";
import { useMe } from "./queries";

export default function ProfilePage() {
  const { user, refreshUser } = useAuth();
  const { data: me } = useMe();
  const client = useQueryClient();
  if (!user) return null;

  const sendLink = () =>
    sendEmailVerification(user)
      .then(() => toast.success("We sent you a link. Open it, then come back here."))
      .catch((error) => toast.error(authMessage(error)));

  const check = async () => {
    try {
      await user.reload();
      if (!user.emailVerified) {
        toast.error("Your email is not confirmed yet.");
        return;
      }
      // The server reads this from the token, so it needs a new one.
      await user.getIdToken(true);
      refreshUser();
      await client.invalidateQueries({ queryKey: ["private", "me"] });
      toast.success("Email confirmed");
    } catch (error) {
      toast.error(authMessage(error));
    }
  };

  return (
    <Card className="mx-auto max-w-md p-8 text-center">
      {user.photoURL ? (
        <img
          src={user.photoURL}
          alt=""
          referrerPolicy="no-referrer"
          className="mx-auto h-20 w-20 rounded-full object-cover"
        />
      ) : (
        <CircleUserRound className="mx-auto h-20 w-20 text-muted-foreground" aria-hidden="true" />
      )}
      <h1 className="mt-4 text-2xl font-bold">{user.displayName || "Your profile"}</h1>
      <p className="break-words text-muted-foreground">{user.email}</p>
      {me && <p className="mt-2 font-semibold">{me.isAdmin ? "Admin" : "Employee"}</p>}
      {!user.emailVerified && (
        <div className="mt-6 border-t pt-6">
          <p>Your email is not confirmed. Admins need a confirmed email.</p>
          <div className="mt-3 flex flex-wrap justify-center gap-2">
            <Button size="sm" onClick={sendLink}>
              Send me a link
            </Button>
            <Button size="sm" variant="outline" onClick={check}>
              I have confirmed it
            </Button>
          </div>
        </div>
      )}
    </Card>
  );
}
