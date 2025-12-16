import { useEffect } from "react";
import { useAuth } from "../store/auth";
import { Input } from "../components/ui/input";
import { Button } from "../components/ui/button";
import { Card } from "../components/ui/card";
import { Label } from "../components/ui/label";
import { api } from "../lib/axios";
import { useToast } from "../hooks/useToast";
import { use } from "react";

export default function Profile() {
  const { user, fetchUser } = useAuth();
  const toast = useToast();

  // const [form, setForm] = useState({
  //   name: user?.name || "",
  //   email: user?.email || "",
  // });
  console.log("userinProfile", user.user.name);
  // const updateProfile = async (e) => {
  //   e.preventDefault();
  //   try {
  //     await api.get("/users/me");
  //     toast.success("Updated", "Profile updated successfully");
  //     fetchUser();
  //   } catch (err) {
  //     toast.error(
  //       "Error",
  //       err?.response?.data?.error || "Could not update profile"
  //     );
  //   }
  // };

  useEffect(() => {
    fetchUser();
  }, []);
  return (
    <div className="max-w-xl mx-auto mt-10">
      <Card className="p-6 space-y-4">
        <h2 className="text-xl font-semibold">My Profile</h2>
        <div>Name: {user.user.name}</div>
        {/* 
        <form onSubmit={updateProfile} className="space-y-4">
          <div>
            <Label>Name</Label>
            <Input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
            />
          </div>

          <div>
            <Label>Email</Label>
            <Input
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
            />
          </div>

          <Button className="w-full">Save Changes</Button>
        </form> */}
      </Card>
    </div>
  );
}
