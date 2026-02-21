import { createSlice } from "@reduxjs/toolkit";

const initialState = {
  posts: [
    {
      id: 1,
      username: "beautifull_me",
      profileImg: "/bogum.jpg",
      postImg: "/beauty.jpg",
      caption: "if you see this softness of bogum - it is the beautiful day",
      likes: 120,
      liked: false,
      saved: false,
    },
    {
      id: 2,
      username: "ot_7",
      profileImg: "/bts.webp",          
      postImg: "/yellow.jpg",
      caption: "this smile will melt you and break you peices",
      likes: 89,
      liked: false,
      saved: false,
    },
    {
      id: 3,                            
      username: "the_girl",
      profileImg: "/kendall.jpg",
      postImg: "/white_kendal.jpg",    
      caption: "Walk with pride > beauty with brine",
      likes: 210,
      liked: false,
      saved: false,
    },
    {
      id: 4,                            
      username: "Flower_kim",
      profileImg: "/pro2.jpg",          
      postImg: "/lana.jpg",             
      caption: "just feel the innocents of beauty",
      likes: 156,
      liked: false,
      saved: false,
    },
        {
      id: 5,                            
      username: "viva",
      profileImg: "/rana.jpg",          
      postImg: "/water.jpg",             
      caption: "when eyes and hands are speaking , why need for sound..!",
      likes: 156,
      liked: false,
      saved: false,
    },
        {
      id: 6,                            
      username: "versace",
      profileImg: "/vdog.jpg",          
      postImg: "/belli.jpg",             
      caption: "gloww!",
      likes: 1000,
      liked: false,
      saved: false,
    },
  ],
};

const PostSlice = createSlice({
  name: "post",
  initialState,
  reducers: {
    toggleLike: (state, action) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.liked = !post.liked;
        post.liked ? post.likes++ : post.likes--;
      }
    },
    toggleSave: (state, action) => {
      const post = state.posts.find(p => p.id === action.payload);
      if (post) {
        post.saved = !post.saved;
      }
    },
  },
});

export const { toggleLike, toggleSave } = PostSlice.actions;
export default PostSlice.reducer;
