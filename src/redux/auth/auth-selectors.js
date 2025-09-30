export const selectAuth = store => store.auth;

export const selectAuthUser = store => store.auth.user;
export const selectUser = store => store.auth.user;

export const selectToken = store => store.auth.token;

export const selectIsAuthenticated = store => !!store.auth.token;

export const selectProfile = store => store.auth.profile;