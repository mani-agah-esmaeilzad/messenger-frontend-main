import { LoginWithEmailDto, UserResponse } from "@/shared/api";

const seedAccessToken = "seed-user-access-token";

const seedCredentials = {
  email: "demo@messenger.local",
  password: "demo123",
};

export const seedUser: UserResponse = {
  id: "seed-user-id",
  email: seedCredentials.email,
  createdAt: "2026-01-01T00:00:00.000Z",
  nickname: "DemoUser",
  firstName: "Demo",
  lastName: "User",
  photo: ["/image/avatar.jpg"],
  status: "Онлайн",
  roles: ["user"],
};

export const isSeedUserEnabled =
  process.env.NEXT_PUBLIC_ENABLE_SEED_USER_LOGIN === "true";

export const getSeedAccessToken = () => JSON.stringify(seedAccessToken);

export const isSeedLogin = (credentials: LoginWithEmailDto) => {
  return (
    credentials.email === seedCredentials.email &&
    credentials.password === seedCredentials.password
  );
};

export const isSeedAccessToken = (token: string | null) => {
  return token === getSeedAccessToken();
};

export const seedUserCredentials = seedCredentials;
