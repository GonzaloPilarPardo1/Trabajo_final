//import React from "react";

import HeaderLeftSide from "../../Componets/left_side/Header";
import Search_bar from "../../Componets/left_side/Search";
import ChatList from "../../Hook/useContactList";
import './LeftSideScreen.css'

export default function LeftSideScreen() {
  return (
    <div className="leftside">
      <HeaderLeftSide/>
      <form className="leftside_fm_search">
        <Search_bar/>
      </form>
      <div className="leftside_contact_cards">
        <ChatList/>
      </div>
    </div>
  );
}
