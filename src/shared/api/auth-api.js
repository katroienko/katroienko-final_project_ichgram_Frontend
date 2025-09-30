import backendInstance from "./instance";

// запрашиваем ссилку. для логина через гугл.
export const getGoogleLoginLinkApi = async () => {
    const {data} = await backendInstance.get("/auth/google-login-link");
    return data;
}

// делаем запрос на бекенд с кодом которий пришол в урл как доп параметер.
export const confirmGoogleOauthApi = async code => {
    const {data} = await backendInstance.post("/auth/confirm-google-oauth", {code});
    return data;
}

export const verifyUserApi = async code => {
    const {data} = await backendInstance.post("/auth/verify", {code});
    return data;
}

export const loginUserApi = async payload => {
    const {data} = await backendInstance.post("/auth/login", payload);
    backendInstance.defaults.headers["Authorization"] = `Bearer ${data.token}`;
    return data;
}

export const getCurrentUserApi = async token => {
    backendInstance.defaults.headers["Authorization"] = `Bearer ${token}`;
    try {
        const {data} = await backendInstance.get("/auth/current");
        backendInstance.defaults.headers["Authorization"] = `Bearer ${data.token}`;
        return data;
    }
    catch(error) {
        delete backendInstance.defaults.headers["Authorization"];
        throw error;
    }
}

export const logoutUserApi = async()=> {
    const {data} = await backendInstance.post("/auth/logout");
    delete backendInstance.defaults.headers["Authorization"];
    return data;
}

export const getProfileApi = async (token) => {
    backendInstance.defaults.headers["Authorization"] = `Bearer ${token}`;
    const { data } = await backendInstance.get("/users/profile");
    return data;
}

export const updateProfileApi = async (profileData, token) => {
    backendInstance.defaults.headers["Authorization"] = `Bearer ${token}`;
    const { data } = await backendInstance.put("/users/profile", profileData);
    return data;
}

export const uploadProfilePhotoApi = async (photoFile, token) => {
    backendInstance.defaults.headers["Authorization"] = `Bearer ${token}`;
    const formData = new FormData();
    formData.append("photo", photoFile);
    const { data } = await backendInstance.post("/users/profile/photo", formData, {
        headers: {
            "Content-Type": "multipart/form-data",
        },
    });
    return data;
}

