import { useState, useEffect, useCallback, useRef } from "react";

const I = {
  menu:     <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M3 18h18v-2H3v2zm0-5h18v-2H3v2zm0-7v2h18V6H3z"/></svg>,
  home:     <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z"/></svg>,
  shorts:   <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M17.77 10.32l-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.23-2.53-5.06-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25l1.2.5L6 14.93c-1.84.97-2.53 3.23-1.56 5.07C5.1 21.25 6.55 22 8 22c.69 0 1.39-.17 2.01-.5L18 17.06c1.29-.68 2.07-2.04 2-3.49-.07-1.42-.93-2.68-2.23-3.25zM10 14.65v-5.3L15 12l-5 2.65z"/></svg>,
  subs:     <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M10 18v-2h4v2h-4zm-4-4v-2h12v2H6zm-2-4V8h16v2H4z"/></svg>,
  mypage:   <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 3c1.66 0 3 1.34 3 3s-1.34 3-3 3-3-1.34-3-3 1.34-3 3-3zm0 14.2c-2.5 0-4.71-1.28-6-3.22.03-1.99 4-3.08 6-3.08 1.99 0 5.97 1.09 6 3.08-1.29 1.94-3.5 3.22-6 3.22z"/></svg>,
  history:  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M13 3c-4.97 0-9 4.03-9 9H1l3.89 3.89.07.14L9 12H6c0-3.87 3.13-7 7-7s7 3.13 7 7-3.13 7-7 7c-1.93 0-3.68-.79-4.94-2.06l-1.42 1.42C8.27 19.99 10.51 21 13 21c4.97 0 9-4.03 9-9s-4.03-9-9-9zm-1 5v5l4.28 2.54.72-1.21-3.5-2.08V8H12z"/></svg>,
  playlist: <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M4 6H2v14c0 1.1.9 2 2 2h14v-2H4V6zm16-4H8c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h12c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2zm-8 12.5v-9l6 4.5-6 4.5z"/></svg>,
  watchlater:<svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10 10-4.5 10-10S17.5 2 12 2zm0 18c-4.41 0-8-3.59-8-8s3.59-8 8-8 8 3.59 8 8-3.59 8-8 8zm.5-13H11v6l5.25 3.15.75-1.23-4.5-2.67V7z"/></svg>,
  liked:    <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M1 21h4V9H1v12zm22-11c0-1.1-.9-2-2-2h-6.31l.95-4.57.03-.32c0-.41-.17-.79-.44-1.06L14.17 1 7.59 7.59C7.22 7.95 7 8.45 7 9v10c0 1.1.9 2 2 2h9c.83 0 1.54-.5 1.84-1.22l3.02-7.05c.09-.23.14-.47.14-.73v-2z"/></svg>,
  offline:  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M19 9h-4V3H9v6H5l7 7 7-7zm-8 2V5h2v6h1.17L12 13.17 9.83 11H11zm-6 7h14v2H5z"/></svg>,
  premium:  <svg viewBox="0 0 24 24" width="22" height="22" fill="#FF0000"><path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5"/></svg>,
  music:    <svg viewBox="0 0 24 24" width="22" height="22" fill="#FF0000"><path d="M12 3v10.55c-.59-.34-1.27-.55-2-.55-2.21 0-4 1.79-4 4s1.79 4 4 4 4-1.79 4-4V7h4V3h-6z"/></svg>,
  kids:     <svg viewBox="0 0 24 24" width="22" height="22" fill="#FF0000"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/></svg>,
  explore:  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm0 18c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8zm-5.5-2.69l7.72-3.22 3.22-7.72-7.72 3.22-3.22 7.72zm5.5-6.31c.69 0 1.25.56 1.25 1.25S12.69 13.75 12 13.75 10.75 13.19 10.75 12.5 11.31 11.25 12 11.25z"/></svg>,
  shopping: <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M7 18c-1.1 0-1.99.9-1.99 2S5.9 22 7 22s2-.9 2-2-.9-2-2-2zM1 2v2h2l3.6 7.59-1.35 2.45c-.16.28-.25.61-.25.96C5 16.1 6.1 17 7 17h11v-2H7.42c-.14 0-.25-.11-.25-.25l.03-.12.9-1.63H19c.75 0 1.41-.41 1.75-1.03l3.58-6.49A1 1 0 0023.25 4H5.21l-.94-2H1zm16 16c-1.1 0-1.99.9-1.99 2s.89 2 1.99 2 2-.9 2-2-.9-2-2-2z"/></svg>,
  search:   <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M15.5 14h-.79l-.28-.27C15.41 12.59 16 11.11 16 9.5 16 5.91 13.09 3 9.5 3S3 5.91 3 9.5 5.91 16 9.5 16c1.61 0 3.09-.59 4.23-1.57l.27.28v.79l5 4.99L20.49 19l-4.99-5zm-6 0C7.01 14 5 11.99 5 9.5S7.01 5 9.5 5 14 7.01 14 9.5 11.99 14 9.5 14z"/></svg>,
  mic:      <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 14c1.66 0 3-1.34 3-3V5c0-1.66-1.34-3-3-3S9 3.34 9 5v6c0 1.66 1.34 3 3 3zm5.91-3c-.49 0-.9.36-.98.85C16.52 14.2 14.47 16 12 16s-4.52-1.8-4.93-4.15c-.08-.49-.49-.85-.98-.85-.61 0-1.09.54-1 1.14.49 3 2.89 5.35 5.91 5.78V20c0 .55.45 1 1 1s1-.45 1-1v-2.08c3.02-.43 5.42-2.78 5.91-5.78.1-.6-.39-1.14-1-1.14z"/></svg>,
  bell:     <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 22c1.1 0 2-.9 2-2h-4c0 1.1.9 2 2 2zm6-6v-5c0-3.07-1.64-5.64-4.5-6.32V4c0-.83-.67-1.5-1.5-1.5s-1.5.67-1.5 1.5v.68C7.63 5.36 6 7.92 6 11v5l-2 2v1h16v-1l-2-2z"/></svg>,
  create:   <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17 12.5h-4.5V17h-1v-4.5H7v-1h4.5V7h1v4.5H17v1z"/></svg>,
  more:     <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M12 8c1.1 0 2-.9 2-2s-.9-2-2-2-2 .9-2 2 .9 2 2 2zm0 2c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2zm0 6c-1.1 0-2 .9-2 2s.9 2 2 2 2-.9 2-2-.9-2-2-2z"/></svg>,
  setting:  <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M19.14 12.94c.04-.3.06-.61.06-.94 0-.32-.02-.64-.07-.94l2.03-1.58c.18-.14.23-.41.12-.61l-1.92-3.32c-.12-.22-.37-.29-.59-.22l-2.39.96c-.5-.38-1.03-.7-1.62-.94l-.36-2.54c-.04-.24-.24-.41-.48-.41h-3.84c-.24 0-.43.17-.47.41l-.36 2.54c-.59.24-1.13.57-1.62.94l-2.39-.96c-.22-.08-.47 0-.59.22L2.74 8.87c-.12.21-.08.47.12.61l2.03 1.58c-.05.3-.09.63-.09.94s.02.64.07.94l-2.03 1.58c-.18.14-.23.41-.12.61l1.92 3.32c.12.22.37.29.59.22l2.39-.96c.5.38 1.03.7 1.62.94l.36 2.54c.05.24.24.41.48.41h3.84c.24 0 .44-.17.47-.41l.36-2.54c.59-.24 1.13-.56 1.62-.94l2.39.96c.22.08.47 0 .59-.22l1.92-3.32c.12-.22.07-.47-.12-.61l-2.01-1.58zM12 15.6c-1.98 0-3.6-1.62-3.6-3.6s1.62-3.6 3.6-3.6 3.6 1.62 3.6 3.6-1.62 3.6-3.6 3.6z"/></svg>,
  help:     <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 17h-2v-2h2v2zm2.07-7.75l-.9.92C13.45 12.9 13 13.5 13 15h-2v-.5c0-1.1.45-2.1 1.17-2.83l1.24-1.26c.37-.36.59-.86.59-1.41 0-1.1-.9-2-2-2s-2 .9-2 2H8c0-2.21 1.79-4 4-4s4 1.79 4 4c0 .88-.36 1.68-.93 2.25z"/></svg>,
  feedback: <svg viewBox="0 0 24 24" width="22" height="22" fill="currentColor"><path d="M20 2H4c-1.1 0-2 .9-2 2v18l4-4h14c1.1 0 2-.9 2-2V4c0-1.1-.9-2-2-2z"/></svg>,
  chevron:  <svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor"><path d="M10 6L8.59 7.41 13.17 12l-4.58 4.59L10 18l6-6z"/></svg>,
  verified: <svg viewBox="0 0 24 24" width="13" height="13" fill="#aaa"><path d="M23 12l-2.44-2.78.34-3.68-3.61-.82-1.89-3.18L12 2.96 8.6 1.54 6.71 4.72l-3.61.81.34 3.68L1 12l2.44 2.78-.34 3.69 3.61.82 1.89 3.18 3.39-1.43 3.4 1.43 1.89-3.18 3.61-.82-.34-3.68L23 12zm-12.91 4.72l-3.8-3.81 1.48-1.48 2.32 2.33 5.85-5.87 1.48 1.48-7.33 7.35z"/></svg>,
};

const FILTER_CHIPS = ["전체","음악","책/지식","영화","Vtuber","애니메이션","최근에 업로드된 동영상","감상한 동영상","새로운 맞춤 동영상"];

const SUBSCRIPTIONS = [
  { initial:"하", label:"하나코 나나 HANAKO NANA", handle:"@hanako_nana", dot:true },
  { initial:"너", label:"너진똑 NJT BOOK", handle:"@NJT_BOOK", dot:true },
  { initial:"몽", label:"몽구로운 지식", handle:"channel/UCy9SHpHGDW261-qbbwzcy4Q", dot:false },
  { initial:"지", label:"지무비 : G Movie", handle:"@지무비", dot:true },
  { initial:"스", label:"스텔라이브 StelLi...", handle:"@stellive_official", dot:false },
  { initial:"D", label:"DAZBEE official", handle:"@dazbeeofficial", dot:false },
  { initial:"취", label:"취한무드등", handle:"@drunkmoodlamp", dot:false },
];

const NOTIFS = [
  { id:1, channel:"지무비 : G Movie", text:"신작 코미디 영화 리뷰 업로드", time:"1시간 전", initial:"지", url:"https://www.youtube.com/watch?v=eiX3q3Rsvko" },
  { id:2, channel:"너진똑 NJT BOOK", text:"새로운 인문학 영상 업로드", time:"3시간 전", initial:"너", url:"https://www.youtube.com/@NJT_BOOK" },
  { id:3, channel:"하나코 나나 HANAKO NANA", text:"방송 다시보기 업로드됨", time:"5시간 전", initial:"하", url:"https://www.youtube.com/@hanako_nana" },
  { id:4, channel:"몽구로운 지식", text:"아델리펭귄 이야기 영상 업로드", time:"어제", initial:"몽", url:"https://www.youtube.com/watch?v=O7q6TqDH3Ow" },
  { id:5, channel:"지무비 : G Movie", text:"새로운 드라마 리뷰 업로드", time:"2일 전", initial:"지", url:"https://www.youtube.com/watch?v=jeDVoOfTYyY" },
];

const VIDEO_POOL = [
  { title:"나나방에 조카(리코)가 왔어요 [하나코 나나,유즈하 리코 클립]", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 8.4만회", time:"4개월 전", duration:"12:30", url:"https://www.youtube.com/watch?v=dSQ1lS_2Mms", chUrl:"https://www.youtube.com/@hanako_nana" },
  { title:"ㅋㅋㅋㅋㅋ와.. 키아누 리브스가 그동안 쌓아온 모든 이미지 다 갖다버린, 진짜 개웃긴 신작 코미디 영화", channel:"지무비 : G Movie", chInitial:"지", views:"조회수 152만회", time:"3개월 전", duration:"24:18", url:"https://www.youtube.com/watch?v=eiX3q3Rsvko", chUrl:"https://www.youtube.com/@지무비" },
  { title:"호기심 많고 자기주장이 강한 '아델리 펭귄' 이야기", channel:"몽구로운 지식", chInitial:"몽", views:"조회수 41만회", time:"3년 전", duration:"9:42", url:"https://www.youtube.com/watch?v=HQ9C21FALfY", chUrl:"https://www.youtube.com/channel/UCy9SHpHGDW261-qbbwzcy4Q" },
  { title:"안녕하세요 너 진짜 똑똑하다입니다.", channel:"너진똑 NJT BOOK", chInitial:"너", views:"조회수 98만회", time:"5년 전", duration:"11:05", url:"https://www.youtube.com/watch?v=9q4FqErEoVI", chUrl:"https://www.youtube.com/@NJT_BOOK" },
  { title:"「정신차려」하나코 나나 모닝콜 #shorts", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 5.2만회", time:"6개월 전", duration:"0:28", url:"https://www.youtube.com/shorts/aKmJTquQ14I", chUrl:"https://www.youtube.com/@hanako_nana", isShort:true },
  { title:"와..드라마 역사 최초로, 화제성 1위 찍고 시청률 1위 찢어버린 신작 드라마", channel:"지무비 : G Movie", chInitial:"지", views:"조회수 89만회", time:"2개월 전", duration:"19:47", url:"https://www.youtube.com/watch?v=jeDVoOfTYyY", chUrl:"https://www.youtube.com/@지무비" },
  { title:"?? : 이렇게 골 때리는 동물을 본 적이 없어요.", channel:"몽구로운 지식", chInitial:"몽", views:"조회수 67만회", time:"10개월 전", duration:"6:18", url:"https://www.youtube.com/watch?v=O7q6TqDH3Ow", chUrl:"https://www.youtube.com/channel/UCy9SHpHGDW261-qbbwzcy4Q" },
  { title:"신학과 신앙, 변증법, 에토스 파토스 로고스, 믿음과 이성, 기독교의 역사를 1시간 안에 정리", channel:"너진똑 NJT BOOK", chInitial:"너", views:"조회수 134만회", time:"1년 전", duration:"58:12", url:"https://www.youtube.com/watch?v=sVBSF0MV8v0", chUrl:"https://www.youtube.com/@NJT_BOOK" },
  { title:"누울까? 확 누워버릴까..? [핫클립]", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 6.1만회", time:"1개월 전", duration:"4:52", url:"https://www.youtube.com/watch?v=F7Ax4blTDQU", chUrl:"https://www.youtube.com/@hanako_nana" },
  { title:"설정부터 정신 나간 2026 레전드 코미디 영화", channel:"지무비 : G Movie", chInitial:"지", views:"조회수 121만회", time:"1개월 전", duration:"21:09", url:"https://www.youtube.com/watch?v=hoNnXIDawCo", chUrl:"https://www.youtube.com/@지무비" },
  { title:"너진똑 채널 더 보러가기 (인문학·자기계발) →", channel:"너진똑 NJT BOOK", chInitial:"너", views:"구독자 150만", time:"", duration:"", url:"https://www.youtube.com/@NJT_BOOK", chUrl:"https://www.youtube.com/@NJT_BOOK", isChannelLink:true },
  { title:"그건 있을 수 없는 거야 [핫클립]", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 5.5만회", time:"5개월 전", duration:"3:40", url:"https://www.youtube.com/watch?v=Kkx8t5k_njQ", chUrl:"https://www.youtube.com/@hanako_nana" },
  { title:"oddloop (FREDERIC) / 하나코 나나 3D Cover", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 6.8만회", time:"3개월 전", duration:"0:41", url:"https://www.youtube.com/shorts/qOih3rcLKA0", chUrl:"https://www.youtube.com/@hanako_nana", isShort:true },
  { title:"와.. 진짜 JONNA 재밌습니다... 입소문만으로 OTT 통합 1위 찍은 역대급 타임슬립 드라마", channel:"지무비 : G Movie", chInitial:"지", views:"조회수 67만회", time:"2개월 전", duration:"23:14", url:"https://www.youtube.com/watch?v=OYDJQMd5uo4", chUrl:"https://www.youtube.com/@지무비" },
  { title:"나쇼츠 똑바로 해라 #animation #shorts #하나코나나", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 3.1만회", time:"11개월 전", duration:"0:33", url:"https://www.youtube.com/shorts/oVpgAOoYoKU", videoId:"oVpgAOoYoKU", chUrl:"https://www.youtube.com/@hanako_nana", isShort:true },
  { title:"나라도 괜찮겠어? [핫클립]", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 4.3만회", time:"1주 전", duration:"5:18", url:"https://www.youtube.com/watch?v=xnvEZ-2dNB0", chUrl:"https://www.youtube.com/@hanako_nana" },
  { title:"무빙+극한직업이 합쳐진, 2025년 1위 확정 개웃긴 초능력 신작 영화 ≪하이파이브≫", channel:"지무비 : G Movie", chInitial:"지", views:"조회수 95만회", time:"3주 전", duration:"20:33", url:"https://www.youtube.com/watch?v=oYCMSk3U6C4", videoId:"oYCMSk3U6C4", chUrl:"https://www.youtube.com/@지무비" },
  { title:"'남극의 깡패'라니…아델리펭귄이 억울한 이유", channel:"몽구로운 지식", chInitial:"몽", views:"조회수 19만회", time:"4개월 전", duration:"5:33", url:"https://www.youtube.com/watch?v=88om3Og2e-8", videoId:"88om3Og2e-8", chUrl:"https://www.youtube.com/channel/UCy9SHpHGDW261-qbbwzcy4Q" },
  { title:"책을 읽어야 되는 진짜 이유", channel:"너진똑 NJT BOOK", chInitial:"너", views:"조회수 156만회", time:"3년 전", duration:"14:38", url:"https://www.youtube.com/watch?v=bmpEyLw_NNs", videoId:"bmpEyLw_NNs", chUrl:"https://www.youtube.com/@NJT_BOOK" },
  { title:"클립 안대! [나나] #스텔라이브 #버튜버 #키리누키", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 4.5만회", time:"5개월 전", duration:"0:36", url:"https://www.youtube.com/shorts/PIhOqSgKnyY", videoId:"PIhOqSgKnyY", chUrl:"https://www.youtube.com/@hanako_nana", isShort:true },
  { title:"티젠전을 보고 감명 받은 나나", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 3.9만회", time:"1주 전", duration:"6:02", url:"https://www.youtube.com/watch?v=PXwWnN-8xHk", videoId:"PXwWnN-8xHk", chUrl:"https://www.youtube.com/@hanako_nana" },
  { title:"지무비 채널 더 보러가기 →", channel:"지무비 : G Movie", chInitial:"지", views:"구독자 280만", time:"", duration:"", url:"https://www.youtube.com/@지무비", chUrl:"https://www.youtube.com/@지무비", isChannelLink:true },
  { title:"자신의 빨간약을 알아버린 나나", channel:"하나코 나나 HANAKO NANA", chInitial:"하", views:"조회수 9.9만회", time:"1년 전", duration:"0:58", url:"https://www.youtube.com/shorts/hjXyENz89BI", videoId:"hjXyENz89BI", chUrl:"https://www.youtube.com/@hanako_nana", isShort:true },
  { title:"너진똑 채널 더 보러가기 →", channel:"너진똑 NJT BOOK", chInitial:"너", views:"구독자 150만", time:"", duration:"", url:"https://www.youtube.com/@NJT_BOOK", chUrl:"https://www.youtube.com/@NJT_BOOK", isChannelLink:true },
];

const SHORTS = [
  { id:1, title:"「정신차려」하나코 나나 모닝콜", channel:"하나코 나나 HANAKO NANA", url:"https://www.youtube.com/shorts/aKmJTquQ14I" },
  { id:2, title:"똑바로 해라 #animation #하나코나나", channel:"하나코 나나 HANAKO NANA", url:"https://www.youtube.com/shorts/oVpgAOoYoKU" },
  { id:3, title:"oddloop (FREDERIC) / 하나코 나나 3D Cover", channel:"하나코 나나 HANAKO NANA", url:"https://www.youtube.com/shorts/qOih3rcLKA0" },
  { id:4, title:"클립 안대! [나나] #스텔라이브 #키리누키", channel:"하나코 나나 HANAKO NANA", url:"https://www.youtube.com/shorts/PIhOqSgKnyY" },
  { id:5, title:"자신의 빨간약을 알아버린 나나", channel:"하나코 나나 HANAKO NANA", url:"https://www.youtube.com/shorts/hjXyENz89BI" },
  { id:6, title:"?? : 이렇게 골 때리는 동물을 본 적이 없어요.", channel:"몽구로운 지식", url:"https://www.youtube.com/watch?v=O7q6TqDH3Ow" },
];

const THUMB_COLORS = ["#1a1a2e","#16213e","#0f3460","#1b262c","#2d132c","#1c1c1c","#0d0d0d","#1a2634","#2c2c54","#1e272e","#0a192f","#112240","#1d3557","#2b2d42","#212529"];
const AVATAR_COLORS = { 하:"#10B981", 너:"#3B82F6", 몽:"#F59E0B", 지:"#EF4444", 스:"#06B6D4", D:"#EC4899", 취:"#22C55E", M:"#8B5CF6" };

function extractVideoId(url) {
  if (!url) return null;
  const watchMatch = url.match(/[?&]v=([^&]+)/);
  if (watchMatch) return watchMatch[1];
  const shortsMatch = url.match(/\/shorts\/([^/?]+)/);
  if (shortsMatch) return shortsMatch[1];
  return null;
}
function thumbUrl(video) {
  const id = video.videoId || extractVideoId(video.url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

function thumbColor(id) { return THUMB_COLORS[id % THUMB_COLORS.length]; }
function avatarColor(ch) { return AVATAR_COLORS[ch] || "#555"; }
function makeVideos(startId, count) {
  return Array.from({ length: count }, (_, i) => ({ ...VIDEO_POOL[(startId + i) % VIDEO_POOL.length], id: startId + i }));
}
function openUrl(url) {
  if (!url) return;
  let safeUrl = url;
  try {
    safeUrl = encodeURI(url);
  } catch (e) { /* fallback to raw url */ }
  const a = document.createElement("a");
  a.href = safeUrl;
  a.target = "_blank";
  a.rel = "noopener noreferrer";
  document.body.appendChild(a);
  a.click();
  document.body.removeChild(a);
}

function Avatar({ initial, size = 28 }) {
  return (
    <div style={{ width:size,height:size,borderRadius:"50%",background:avatarColor(initial),display:"flex",alignItems:"center",justifyContent:"center",fontSize:size*0.42,color:"#fff",fontWeight:700,flexShrink:0,fontFamily:"'Noto Sans KR','Roboto',sans-serif" }}>
      {initial}
    </div>
  );
}

function YoutubeWordmark({ onClick }) {
  return (
    <div onClick={onClick} style={{ display:"flex",alignItems:"center",gap:1,cursor:"pointer" }}>
      <svg viewBox="0 0 90 20" width="90" height="20" style={{ display:"block" }}>
        <rect x="0" y="1" width="26" height="18" rx="4" fill="#FF0000"/>
        <polygon points="10,5.5 10,14.5 19,10" fill="white"/>
        <text x="30" y="15" fontFamily="'Roboto','Arial',sans-serif" fontWeight="700" fontSize="15.5" letterSpacing="-0.3" fill="white">YouTube</text>
      </svg>
      <span style={{ fontSize:9,color:"#aaa",alignSelf:"flex-start",marginTop:3,marginLeft:1,fontFamily:"'Roboto',sans-serif" }}>KR</span>
    </div>
  );
}

function SidebarItem({ icon, label, active, onClick }) {
  return (
    <div onClick={onClick}
      style={{ display:"flex",alignItems:"center",gap:6,padding:"0 12px",height:40,borderRadius:10,cursor:"pointer",background:active?"#272727":"transparent",fontWeight:active?600:400,margin:"0 4px" }}
      onPointerEnter={e=>e.currentTarget.style.background="#272727"}
      onPointerLeave={e=>e.currentTarget.style.background=active?"#272727":"transparent"}
    >
      <span style={{ color:"#f1f1f1",display:"flex",alignItems:"center",flexShrink:0,width:24 }}>{icon}</span>
      <span style={{ fontSize:14,whiteSpace:"nowrap",overflow:"hidden",textOverflow:"ellipsis" }}>{label}</span>
    </div>
  );
}

function SidebarDivider() {
  return <div style={{ borderTop:"1px solid #272727",margin:"8px 0" }}/>;
}

function SidebarLabel({ label }) {
  return <div style={{ padding:"8px 16px 4px",fontSize:15,fontWeight:600,color:"#f1f1f1" }}>{label}</div>;
}

function VideoCard({ video }) {
  const [hovered, setHovered] = useState(false);
  const [thumbLevel, setThumbLevel] = useState(0); 
  const baseThumb = thumbUrl(video);
  const thumb = baseThumb && thumbLevel === 1 ? baseThumb.replace("hqdefault.jpg","mqdefault.jpg") : baseThumb;
  const showImg = thumb && thumbLevel < 2;
  return (
    <div
      onClick={()=>openUrl(video.url)}
      onMouseEnter={()=>setHovered(true)}
      onMouseLeave={()=>setHovered(false)}
      style={{ cursor:"pointer" }}
    >
      <div style={{ width:"100%",paddingTop:"56.25%",position:"relative",background:thumbColor(video.id),borderRadius:10,overflow:"hidden",filter:hovered?"brightness(1.15)":"brightness(1)",transition:"filter 0.15s" }}>
        {showImg && (
          <img
            src={thumb}
            alt=""
            onError={()=>setThumbLevel(prev => prev + 1)}
            style={{ position:"absolute",inset:0,width:"100%",height:"100%",objectFit:"cover" }}
          />
        )}
        {video.duration && <div style={{ position:"absolute",bottom:5,right:6,background:"rgba(0,0,0,0.88)",color:"#fff",fontSize:12,fontWeight:600,padding:"2px 5px",borderRadius:4,fontFamily:"'Roboto',sans-serif" }}>{video.duration}</div>}
        {video.isShort && <div style={{ position:"absolute",top:7,left:7,background:"rgba(0,0,0,0.7)",color:"#fff",fontSize:10,fontWeight:700,padding:"2px 6px",borderRadius:4,display:"flex",alignItems:"center",gap:3 }}>{I.shorts}Shorts</div>}
        {video.isChannelLink && (
          <div style={{ position:"absolute",inset:0,display:"flex",flexDirection:"column",alignItems:"center",justifyContent:"center",gap:8 }}>
            <Avatar initial={video.chInitial} size={48}/>
            <span style={{ color:"#fff",fontSize:13,fontWeight:600 }}>채널로 이동</span>
          </div>
        )}
        {hovered && !video.isChannelLink && (
          <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center" }}>
            <div style={{ width:44,height:44,borderRadius:"50%",background:"rgba(0,0,0,0.65)",display:"flex",alignItems:"center",justifyContent:"center" }}>
              <div style={{ width:0,height:0,borderTop:"9px solid transparent",borderBottom:"9px solid transparent",borderLeft:"16px solid #fff",marginLeft:3 }}/>
            </div>
          </div>
        )}
      </div>
      <div style={{ display:"flex",gap:8,marginTop:8 }}>
        <span
          onClick={(e)=>{ e.stopPropagation(); openUrl(video.chUrl || video.url); }}
          style={{ cursor:"pointer", display:"flex", flexShrink:0 }}
        >
          <Avatar initial={video.chInitial || video.channel[0]} size={34}/>
        </span>
        <div style={{ flex:1,minWidth:0 }}>
          <p style={{ margin:0,fontSize:14,fontWeight:500,color:"#f1f1f1",lineHeight:"1.4",letterSpacing:"-0.1px",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}>{video.title}</p>
          <p
            onClick={(e)=>{ e.stopPropagation(); openUrl(video.chUrl || video.url); }}
            style={{ margin:"4px 0 0",fontSize:13,color:"#aaa",lineHeight:1.3,fontFamily:"'Roboto','Noto Sans KR',sans-serif",cursor:"pointer" }}
          >{video.channel}</p>
          {(video.views || video.time) && <p style={{ margin:"1px 0 0",fontSize:13,color:"#aaa",lineHeight:1.3,fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}>{video.views}{video.time?` • ${video.time}`:""}</p>}
        </div>
        <button onClick={(e)=>e.stopPropagation()} style={{ background:"none",border:"none",color:"#aaa",cursor:"pointer",padding:"2px",alignSelf:"flex-start",display:"flex",flexShrink:0 }}>{I.more}</button>
      </div>
    </div>
  );
}

function ShortCard({ short }) {
  const [hov, setHov] = useState(false);
  const [fallbackLevel, setFallbackLevel] = useState(0); 
  const id = short.videoId || extractVideoId(short.url);
  const thumb = id
    ? (fallbackLevel === 0 ? `https://i.ytimg.com/vi/${id}/oar2.jpg` : `https://i.ytimg.com/vi/${id}/hqdefault.jpg`)
    : null;
  const showImg = thumb && fallbackLevel < 2;
  return (
    <div onClick={()=>openUrl(short.url)} style={{ cursor:"pointer",flexShrink:0,width:200 }} onMouseEnter={()=>setHov(true)} onMouseLeave={()=>setHov(false)}>
      <div style={{ width:200,height:355,position:"relative",background:thumbColor(short.id+50),borderRadius:14,overflow:"hidden",filter:hov?"brightness(1.2)":"brightness(1)",transition:"filter 0.15s" }}>
        {showImg && (
          <img
            src={thumb}
            alt=""
            onError={()=>setFallbackLevel(prev => prev + 1)}
            style={{ position:"absolute", inset:0, width:"100%", height:"100%", objectFit:"cover" }}
          />
        )}
        {hov && (
          <div style={{ position:"absolute",inset:0,display:"flex",alignItems:"center",justifyContent:"center",background:"rgba(0,0,0,0.15)" }}>
            <div style={{ width:0,height:0,borderTop:"13px solid transparent",borderBottom:"13px solid transparent",borderLeft:"21px solid rgba(255,255,255,0.9)" }}/>
          </div>
        )}
      </div>
      <p style={{ margin:"8px 0 2px",fontSize:14,fontWeight:500,color:"#f1f1f1",letterSpacing:"-0.1px",display:"-webkit-box",WebkitLineClamp:2,WebkitBoxOrient:"vertical",overflow:"hidden",lineHeight:1.35,fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}>{short.title}</p>
      <p style={{ margin:0,fontSize:12,color:"#aaa",fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}>{short.channel}</p>
    </div>
  );
}

function NotifDropdown() {
  return (
    <div style={{ position:"absolute",top:44,right:0,width:380,background:"#212121",borderRadius:12,boxShadow:"0 8px 32px rgba(0,0,0,0.6)",zIndex:300,overflow:"hidden" }}>
      <div style={{ padding:"14px 18px 10px",fontSize:16,fontWeight:600,borderBottom:"1px solid #303030" }}>알림</div>
      {NOTIFS.map(n=>(
        <div key={n.id} onClick={()=>openUrl(n.url)} style={{ display:"flex",gap:12,padding:"12px 16px",cursor:"pointer",borderBottom:"1px solid #2a2a2a" }}
          onPointerEnter={e=>e.currentTarget.style.background="#2a2a2a"}
          onPointerLeave={e=>e.currentTarget.style.background="transparent"}
        >
          <Avatar initial={n.initial} size={40}/>
          <div style={{ flex:1,minWidth:0 }}>
            <p style={{ margin:0,fontSize:13,color:"#f1f1f1",lineHeight:1.4,fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}><b>{n.channel}</b>: {n.text}</p>
            <p style={{ margin:"3px 0 0",fontSize:12,color:"#aaa" }}>{n.time}</p>
          </div>
        </div>
      ))}
      <div style={{ padding:"10px 16px",textAlign:"center",fontSize:13,color:"#3EA6FF",cursor:"pointer" }}>모든 알림 보기</div>
    </div>
  );
}

function ProfileDropdown() {
  const items = [
    { icon:I.mypage, label:"내 채널" },
    { icon:I.setting, label:"YouTube 스튜디오" },
    { icon:I.history, label:"계정 전환" },
    { divider:true },
    { icon:I.premium, label:"YouTube Premium 구매" },
    { icon:I.setting, label:"설정" },
    { divider:true },
    { icon:I.help, label:"고객센터" },
    { icon:I.feedback, label:"의견 보내기" },
    { divider:true },
    { icon:I.setting, label:"테마: 어둡게" },
    { icon:I.setting, label:"언어: 한국어" },
  ];
  return (
    <div style={{ position:"absolute",top:44,right:0,width:280,background:"#212121",borderRadius:12,boxShadow:"0 8px 32px rgba(0,0,0,0.6)",zIndex:300,overflow:"hidden",padding:"8px 0" }}>
      <div style={{ display:"flex",gap:12,padding:"10px 16px 12px",borderBottom:"1px solid #303030" }}>
        <div style={{ width:38,height:38,borderRadius:"50%",background:"#3B82F6",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:"#fff",fontSize:16,flexShrink:0 }}>나</div>
        <div>
          <p style={{ margin:0,fontSize:14,fontWeight:600 }}>나의 채널</p>
          <p style={{ margin:"2px 0 0",fontSize:12,color:"#aaa" }}>@mychannel</p>
          <p style={{ margin:"4px 0 0",fontSize:12,color:"#3EA6FF",cursor:"pointer" }}>Google 계정 관리</p>
        </div>
      </div>
      {items.map((item,i)=>
        item.divider
          ? <div key={i} style={{ borderTop:"1px solid #303030",margin:"4px 0" }}/>
          : <div key={i} style={{ display:"flex",alignItems:"center",gap:14,padding:"9px 16px",cursor:"pointer",fontSize:14 }}
              onPointerEnter={e=>e.currentTarget.style.background="#2a2a2a"}
              onPointerLeave={e=>e.currentTarget.style.background="transparent"}
            >
              <span style={{ color:"#f1f1f1",display:"flex",flexShrink:0 }}>{item.icon}</span>
              <span>{item.label}</span>
            </div>
      )}
    </div>
  );
}

const PAGE_SIZE = 12;
const SEARCH_BASE = "https://www.youtube.com/results?search_query=";

export default function App() {
  const [activeChip, setActiveChip] = useState("전체");
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [showMoreSubs, setShowMoreSubs] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [videos, setVideos] = useState(() => makeVideos(0, PAGE_SIZE));
  const [loading, setLoading] = useState(false);
  const [showNotif, setShowNotif] = useState(false);
  const [showProfile, setShowProfile] = useState(false);
  const loaderRef = useRef(null);

  const loadMore = useCallback(() => {
    if (loading) return;
    setLoading(true);
    setTimeout(() => {
      setVideos(prev => [...prev, ...makeVideos(prev.length, PAGE_SIZE)]);
      setLoading(false);
    }, 600);
  }, [loading]);

  useEffect(() => {
    const ob = new IntersectionObserver(entries => { if (entries[0].isIntersecting) loadMore(); }, { threshold:0.1 });
    if (loaderRef.current) ob.observe(loaderRef.current);
    return () => ob.disconnect();
  }, [loadMore]);

  useEffect(() => {
    const handler = () => { setShowNotif(false); setShowProfile(false); };
    document.addEventListener("click", handler);
    return () => document.removeEventListener("click", handler);
  }, []);

  const handleSearch = () => {
    if (!searchQuery.trim()) return;
    openUrl(SEARCH_BASE + encodeURIComponent(searchQuery.trim()));
  };

  const SIDEBAR_W = 240;
  const visibleSubs = showMoreSubs ? SUBSCRIPTIONS : SUBSCRIPTIONS.slice(0, 5);

  return (
    <div style={{ minHeight:"100vh",background:"#0f0f0f",color:"#f1f1f1",fontFamily:"'Roboto','Noto Sans KR','Apple SD Gothic Neo',sans-serif" }}>

      <header style={{ position:"fixed",top:0,left:0,right:0,zIndex:200,height:56,background:"#0f0f0f",display:"flex",alignItems:"center",padding:"0 16px",gap:8,borderBottom:"1px solid #1f1f1f" }}>
        <div style={{ display:"flex",alignItems:"center",gap:14,width:SIDEBAR_W,flexShrink:0 }}>
          <button onClick={()=>setSidebarOpen(v=>!v)} style={{ background:"none",border:"none",color:"#f1f1f1",cursor:"pointer",padding:8,borderRadius:"50%",display:"flex" }}>{I.menu}</button>
          <YoutubeWordmark onClick={()=>openUrl("https://www.youtube.com")}/>
        </div>

        <div style={{ flex:1,display:"flex",alignItems:"center",maxWidth:600,margin:"0 auto",gap:8 }}>
          <div style={{ flex:1,display:"flex",alignItems:"center",border:"1px solid #303030",borderRadius:"22px 0 0 22px",background:"#121212" }}>
            <input value={searchQuery} onChange={e=>setSearchQuery(e.target.value)} onKeyDown={e=>e.key==="Enter"&&handleSearch()} placeholder="검색"
              style={{ flex:1,background:"none",border:"none",color:"#f1f1f1",fontSize:16,padding:"8px 16px",outline:"none",fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}/>
          </div>
          <button onClick={handleSearch} style={{ background:"#222",border:"1px solid #303030",borderLeft:"none",borderRadius:"0 22px 22px 0",padding:"9px 20px",cursor:"pointer",color:"#f1f1f1",display:"flex",alignItems:"center" }}>{I.search}</button>
          <button style={{ background:"#212121",border:"none",borderRadius:"50%",width:38,height:38,cursor:"pointer",color:"#f1f1f1",display:"flex",alignItems:"center",justifyContent:"center" }}>{I.mic}</button>
        </div>

        <div style={{ display:"flex",alignItems:"center",gap:6,marginLeft:"auto" }}>
          <button onClick={()=>openUrl("https://www.youtube.com/upload")} style={{ display:"flex",alignItems:"center",gap:5,background:"transparent",border:"1px solid #383838",color:"#f1f1f1",borderRadius:18,padding:"6px 14px",cursor:"pointer",fontSize:14,fontWeight:500,fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}>
            {I.create} <span>만들기</span>
          </button>

          <div style={{ position:"relative" }} onClick={e=>{e.stopPropagation();setShowNotif(v=>!v);setShowProfile(false);}}>
            <button style={{ background:"none",border:"none",color:"#f1f1f1",cursor:"pointer",padding:8,display:"flex",borderRadius:"50%" }}>{I.bell}</button>
            <span style={{ position:"absolute",top:4,right:4,background:"#FF0000",color:"#fff",fontSize:9,fontWeight:700,width:14,height:14,borderRadius:"50%",display:"flex",alignItems:"center",justifyContent:"center",pointerEvents:"none" }}>9+</span>
            {showNotif && <NotifDropdown/>}
          </div>

          <div style={{ position:"relative" }} onClick={e=>{e.stopPropagation();setShowProfile(v=>!v);setShowNotif(false);}}>
            <div style={{ width:32,height:32,borderRadius:"50%",background:"#3B82F6",display:"flex",alignItems:"center",justifyContent:"center",fontWeight:700,color:"#fff",cursor:"pointer",fontSize:15 }}>나</div>
            {showProfile && <ProfileDropdown/>}
          </div>
        </div>
      </header>

      <div style={{ display:"flex",marginTop:56 }}>

        {sidebarOpen && (
          <aside style={{ width:SIDEBAR_W,flexShrink:0,position:"fixed",top:56,left:0,bottom:0,background:"#0f0f0f",overflowY:"auto",zIndex:100,scrollbarWidth:"thin",scrollbarColor:"#444 transparent",paddingBottom:20 }}>

            <SidebarItem icon={I.home} label="홈" active/>
            <SidebarItem icon={I.shorts} label="Shorts" onClick={()=>openUrl("https://www.youtube.com/shorts")}/>
            <SidebarItem icon={I.subs} label="구독" onClick={()=>openUrl("https://www.youtube.com/feed/subscriptions")}/>

            <SidebarDivider/>
            <SidebarLabel label="내 페이지 ›"/>
            <SidebarItem icon={I.history} label="기록" onClick={()=>openUrl("https://www.youtube.com/feed/history")}/>
            <SidebarItem icon={I.playlist} label="재생목록" onClick={()=>openUrl("https://www.youtube.com/playlist?list=WL")}/>
            <SidebarItem icon={I.watchlater} label="나중에 볼 동영상" onClick={()=>openUrl("https://www.youtube.com/playlist?list=WL")}/>
            <SidebarItem icon={I.liked} label="좋아요 표시한 동영상" onClick={()=>openUrl("https://www.youtube.com/playlist?list=LL")}/>
            <SidebarItem icon={I.offline} label="오프라인 저장 동영상"/>

            <SidebarDivider/>
            <SidebarLabel label="구독"/>
            {visibleSubs.map(s=>(
              <div key={s.label} onClick={()=>openUrl(`https://www.youtube.com/${s.handle}`)} style={{ display:"flex",alignItems:"center",gap:6,padding:"0 12px",height:40,borderRadius:10,cursor:"pointer",margin:"0 4px" }}
                onPointerEnter={e=>e.currentTarget.style.background="#272727"}
                onPointerLeave={e=>e.currentTarget.style.background="transparent"}
              >
                <Avatar initial={s.initial} size={24}/>
                <span style={{ fontSize:14,flex:1,overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap",fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}>{s.label}</span>
                {s.dot && <span style={{ width:6,height:6,borderRadius:"50%",background:"#3EA6FF",flexShrink:0 }}/>}
              </div>
            ))}
            <div style={{ display:"flex",alignItems:"center",gap:6,padding:"0 12px",height:40,borderRadius:10,cursor:"pointer",margin:"0 4px",fontSize:14,color:"#f1f1f1" }}
              onClick={()=>setShowMoreSubs(v=>!v)}
              onPointerEnter={e=>e.currentTarget.style.background="#272727"}
              onPointerLeave={e=>e.currentTarget.style.background="transparent"}
            >
              <span style={{ width:24,display:"flex",justifyContent:"center" }}>{showMoreSubs?"▲":"▼"}</span>
              {showMoreSubs?"접기":"더보기"}
            </div>

            <SidebarDivider/>
            <SidebarLabel label="YouTube 더보기"/>
            <SidebarItem icon={I.premium} label="YouTube Premium" onClick={()=>openUrl("https://www.youtube.com/premium")}/>
            <SidebarItem icon={I.music} label="YouTube Music" onClick={()=>openUrl("https://music.youtube.com")}/>
            <SidebarItem icon={I.kids} label="YouTube Kids" onClick={()=>openUrl("https://www.youtubekids.com")}/>

            <SidebarDivider/>
            <SidebarLabel label="탐색"/>
            <SidebarItem icon={I.shopping} label="쇼핑"/>
            <SidebarItem icon={I.explore} label="탐색" onClick={()=>openUrl("https://www.youtube.com/feed/explore")}/>

            <SidebarDivider/>
            <SidebarItem icon={I.setting} label="설정" onClick={()=>openUrl("https://www.youtube.com/account")}/>
            <SidebarItem icon={I.help} label="고객센터" onClick={()=>openUrl("https://support.google.com/youtube")}/>
            <SidebarItem icon={I.feedback} label="의견 보내기"/>
          </aside>
        )}

        <main style={{ flex:1,marginLeft:sidebarOpen?SIDEBAR_W:0,minHeight:"calc(100vh - 56px)",transition:"margin-left 0.2s" }}>

          <div style={{ position:"sticky",top:56,zIndex:99,background:"#0f0f0f",display:"flex",gap:8,overflowX:"auto",padding:"10px 20px",scrollbarWidth:"none",borderBottom:"1px solid #1f1f1f" }}>
            {FILTER_CHIPS.map(chip=>(
              <button key={chip} onClick={()=>setActiveChip(chip)} style={{ flexShrink:0,padding:"5px 12px",borderRadius:8,border:"none",background:activeChip===chip?"#f1f1f1":"#272727",color:activeChip===chip?"#0f0f0f":"#f1f1f1",fontSize:14,fontWeight:activeChip===chip?600:400,cursor:"pointer",transition:"background 0.12s",whiteSpace:"nowrap",fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}>
                {chip}
              </button>
            ))}
          </div>

          <div style={{ padding:"20px 20px 40px" }}>
            <div style={{ display:"flex",alignItems:"center",justifyContent:"space-between",marginBottom:10 }}>
              <div onClick={()=>openUrl("https://www.youtube.com/shorts")} style={{ display:"flex",alignItems:"center",gap:8,cursor:"pointer" }}>
                <svg viewBox="0 0 24 24" width="24" height="24" fill="#FF0000"><path d="M17.77 10.32l-1.2-.5L18 9.06c1.84-.96 2.53-3.23 1.56-5.06s-3.23-2.53-5.06-1.56L6 6.94c-1.29.68-2.07 2.04-2 3.49.07 1.42.93 2.67 2.22 3.25l1.2.5L6 14.93c-1.84.97-2.53 3.23-1.56 5.07C5.1 21.25 6.55 22 8 22c.69 0 1.39-.17 2.01-.5L18 17.06c1.29-.68 2.07-2.04 2-3.49-.07-1.42-.93-2.68-2.23-3.25zM10 14.65v-5.3L15 12l-5 2.65z"/></svg>
                <span style={{ fontSize:20,fontWeight:700,fontFamily:"'Roboto','Noto Sans KR',sans-serif" }}>Shorts</span>
              </div>
              <button style={{ background:"none",border:"none",color:"#aaa",cursor:"pointer",display:"flex" }}>{I.more}</button>
            </div>
            <div style={{ display:"flex",gap:10,overflowX:"auto",scrollbarWidth:"none",paddingBottom:4,marginBottom:28 }}>
              {SHORTS.map(s=><ShortCard key={s.id} short={s}/>)}
            </div>

            <div className="yt-video-grid">
              {videos.map(v=><VideoCard key={v.id} video={v}/>)}
            </div>

            <div ref={loaderRef} style={{ height:56,display:"flex",alignItems:"center",justifyContent:"center",marginTop:12 }}>
              {loading && (
                <div style={{ display:"flex",gap:6 }}>
                  {[0,1,2].map(i=>(
                    <div key={i} style={{ width:8,height:8,borderRadius:"50%",background:"#aaa",animation:`yt-bounce 0.8s ${i*0.15}s infinite alternate` }}/>
                  ))}
                </div>
              )}
            </div>
          </div>
        </main>
      </div>

      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Roboto:wght@400;500;700&family=Noto+Sans+KR:wght@400;500;700&display=swap');
        @keyframes yt-bounce { from { transform:translateY(0); opacity:0.4; } to { transform:translateY(-8px); opacity:1; } }
        *::-webkit-scrollbar { height:4px; width:6px; }
        *::-webkit-scrollbar-track { background:transparent; }
        *::-webkit-scrollbar-thumb { background:#444; border-radius:4px; }
        input::placeholder { color:#aaa; }
        .yt-video-grid { display:grid; grid-template-columns:repeat(4, 1fr); gap:20px 14px; }
        @media (max-width: 1400px) { .yt-video-grid { grid-template-columns:repeat(3, 1fr); } }
        @media (max-width: 1000px) { .yt-video-grid { grid-template-columns:repeat(2, 1fr); } }
        @media (max-width: 640px) { .yt-video-grid { grid-template-columns:repeat(1, 1fr); } }
      `}</style>
    </div>
  );
}