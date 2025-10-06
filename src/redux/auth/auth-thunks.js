import { createAsyncThunk } from "@reduxjs/toolkit";

import { loginUserApi, logoutUserApi, getCurrentUserApi, confirmGoogleOauthApi, getProfileApi, updateProfileApi, uploadProfilePhotoApi } from "../../shared/api/auth-api";
import usersApi from "../../shared/api/users-api";

export const loginWithGoogle = createAsyncThunk(
    "auth/login-with-google",
    async(code, {rejectWithValue})=> {
        try {
            const data = await confirmGoogleOauthApi(code);
            return data;
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const login = createAsyncThunk(
    "auth/login",
    async(payload, {rejectWithValue})=> {
        try {
            const data = await loginUserApi(payload);
            return data;
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const getCurrent = createAsyncThunk(
    "auth/current",
    async(_, {getState, rejectWithValue}) => {
        try {
            const store = getState();
            const data = await getCurrentUserApi(store.auth.token);
            return data;
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const logout = createAsyncThunk(
    "auth/logout",
    async(_, {rejectWithValue})=> {
        try {
            await logoutUserApi();
            return true;
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const getProfile = createAsyncThunk(
    "auth/getProfile",
    async(_, {getState, rejectWithValue}) => {
        try {
            const store = getState();
            const data = await getProfileApi(store.auth.token);
            return data;
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const updateProfileThunk = createAsyncThunk(
    "auth/updateProfile",
    async(profileData, {getState, rejectWithValue}) => {
        try {
            const store = getState();
            const data = await updateProfileApi(profileData, store.auth.token);
            return data.profile;
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const uploadProfilePhotoThunk = createAsyncThunk(
    "auth/uploadProfilePhoto",
    async(photoFile, {getState, rejectWithValue}) => {
        try {
            const store = getState();
            const data = await uploadProfilePhotoApi(photoFile, store.auth.token);
            return data.photoUrl;
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const followUser = createAsyncThunk(
    "auth/followUser",
    async(userId, {rejectWithValue}) => {
        try {
            const { data } = await usersApi.followUser(userId);
            return { userId, following: data.following };
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)

export const unfollowUser = createAsyncThunk(
    "auth/unfollowUser",
    async(userId, {rejectWithValue}) => {
        try {
            const { data } = await usersApi.unfollowUser(userId);
            return { userId, following: data.following };
        }
        catch(error) {
            return rejectWithValue(error.response?.data?.message || error.message);
        }
    }
)