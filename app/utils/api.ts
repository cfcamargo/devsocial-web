import { $fetch } from "ofetch";

// Base API fetch instance
export const $api = $fetch.create({
  // baseURL: 'https://api.exemplo.com', // Configure your base URL here
  onRequest({ request, options }) {
    // Add auth headers or other generic request logic
    // console.log("Request starting...", request);
  },
  onResponseError({ response }) {
    // Handle global errors, like redirecting on 401
    console.error("API Error:", response.status, response._data);
  },
});
