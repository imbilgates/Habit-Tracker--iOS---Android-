import { useAuth } from "@/src/lib/auth-contex";
import { Redirect } from "expo-router";

const Index = () => {
  const { user, isLoadingUser } = useAuth();

  if (isLoadingUser) return null;

  return <Redirect href={user ? "/(tabs)" : "/auth"} />;
};

export default Index;
