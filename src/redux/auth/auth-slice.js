import {createSlice} from "@reduxjs/toolkit";

import { loginWithGoogle, login, getCurrent, logout, getProfile, updateProfileThunk, uploadProfilePhotoThunk, followUser, unfollowUser } from "./auth-thunks";

const initialState = {
    token: "",
    user: null,
    profile: {
        username: "",
        website: "",
        about: "",
        photo: "",
    },
    loading: false,
    error: null,
};

const authSlice = createSlice({
    name: "auth",
    initialState,
    reducers: {
        updateProfile: (state, { payload }) => {
            state.profile = { ...state.profile, ...payload };
        },
    },
    extraReducers: builder => {
        builder.addCase(loginWithGoogle.pending, (store)=> {
            store.loading = true;
            store.error = null;
        })
        .addCase(loginWithGoogle.fulfilled, (store, {payload})=> {
            store.loading = false;
            store.token = payload.token;
            store.user = payload.user;
        })
        .addCase(loginWithGoogle.rejected, (store, {payload})=> {
            store.loading = false;
            store.error = payload;
        })
        builder.addCase(login.pending, (store)=> {
            store.loading = true;
            store.error = null;
        })
        .addCase(login.fulfilled, (store, {payload})=> {
            store.loading = false;
            store.token = payload.token;
            store.user = payload.user;
        })
        .addCase(login.rejected, (store, {payload})=> {
            store.loading = false;
            store.error = payload;
        })
        .addCase(getCurrent.pending, (store)=> {
            store.loading = true;
            store.error = null;
        })
        .addCase(getCurrent.fulfilled, (store, {payload})=> {
            store.loading = false;
            store.token = payload.token;
            store.user = payload.user;
        })
        .addCase(getCurrent.rejected, ()=> initialState)
        .addCase(logout.pending, (store)=> {
            store.loading = true;
            store.error = null;
        })
        .addCase(logout.fulfilled, ()=> initialState)
        .addCase(logout.rejected, (store, {payload})=> {
            store.loading = false;
            store.error = payload;
        })
        .addCase(getProfile.pending, (store) => {
            store.loading = true;
            store.error = null;
        })
        .addCase(getProfile.fulfilled, (store, {payload}) => {
            store.loading = false;
            store.profile = {
                username: payload.username || "",
                website: payload.profile?.website || "",
                about: payload.profile?.about || "",
                photo: payload.profile?.photo || "",
            };
        })
        .addCase(getProfile.rejected, (store, {payload}) => {
            store.loading = false;
            store.error = payload;
        })
        .addCase(updateProfileThunk.pending, (store) => {
            store.loading = true;
            store.error = null;
        })
        .addCase(updateProfileThunk.fulfilled, (store, {payload}) => {
            store.loading = false;
            store.profile = {
                username: payload.username || "",
                website: payload.website || "",
                about: payload.about || "",
                photo: payload.photo || "",
            };
        })
        .addCase(updateProfileThunk.rejected, (store, {payload}) => {
            store.loading = false;
            store.error = payload;
        })
        .addCase(uploadProfilePhotoThunk.pending, (store) => {
            store.loading = true;
            store.error = null;
        })
        .addCase(uploadProfilePhotoThunk.fulfilled, (store, {payload}) => {
            store.loading = false;
            store.profile.photo = payload;
        })
        .addCase(uploadProfilePhotoThunk.rejected, (store, {payload}) => {
            store.loading = false;
            store.error = payload;
        })
        .addCase(followUser.fulfilled, (store, {payload}) => {
            if (store.user) {
                store.user.following = payload.following;
            }
        })
        .addCase(unfollowUser.fulfilled, (store, {payload}) => {
            if (store.user) {
                store.user.following = payload.following;
            }
        })
    }
});

export const { updateProfile } = authSlice.actions;
export default authSlice.reducer;