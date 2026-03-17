const getTokenFromPayload = (data) => {
  if (!data || typeof data !== "object") {
    return null;
  }

  return (
    data.token ||
    data.accessToken ||
    data.access_token ||
    data.jwtToken ||
    data.jwt ||
    data.data?.token ||
    data.data?.accessToken ||
    data.data?.access_token ||
    data.data?.jwtToken ||
    data.data?.jwt ||
    null
  );
};

const getUserFromPayload = (data) => {
  if (!data || typeof data !== "object") {
    return null;
  }

  return data.user || data.data?.user || data.userData || data.data?.userData || null;
};

export const saveAuth = (data) => {
  const token = getTokenFromPayload(data);
  const user = getUserFromPayload(data);

  if (token) {
    localStorage.setItem("token", token);
  }

  if (user) {
    localStorage.setItem("user", JSON.stringify(user));
  }

  return { token, user };
};

export const getUser = () => {
  return JSON.parse(localStorage.getItem("user"));
};

export const logout = () => {
  localStorage.clear();
};