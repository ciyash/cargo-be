"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_SubAdmin_sub-booking_sub-booking_component_ts"],{

/***/ 4704:
/*!***************************************************************!*\
  !*** ./src/app/SubAdmin/sub-booking/sub-booking.component.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SubBookingComponent: () => (/* binding */ SubBookingComponent)
/* harmony export */ });
/* harmony import */ var D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../shared/route-cities.module */ 36805);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _Branch_Widgets_search_grn_number_search_grn_number_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../Branch/Widgets/search-grn-number/search-grn-number.component */ 12655);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../USER/header/header.component */ 36986);
/* harmony import */ var _shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../shared/billing/billing.component */ 96532);
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ngx-toastr */ 54285);
/* harmony import */ var src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/service/admin.service */ 95832);
/* harmony import */ var _logistics_logistics_api_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../logistics/logistics-api.service */ 4193);


















const _c0 = ["selectElem2"];
const _c1 = ["droupbranch"];
const _c2 = ["Company"];
function SubBookingComponent_small_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Loading dispatch & package types...");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function SubBookingComponent_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r1.dispatchError);
  }
}
function SubBookingComponent_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r2.packageError);
  }
}
function SubBookingComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, " Successfully created booking! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](2, "button", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function SubBookingComponent_option_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r17 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", branch_r17.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"]("", branch_r17.name, "", branch_r17.branchType === "main" ? " (Main)" : "", "");
  }
}
function SubBookingComponent_p_37_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r5.pickupError);
  }
}
function SubBookingComponent_option_45_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r18 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", row_r18.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](row_r18.cityName);
  }
}
function SubBookingComponent_option_54_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row1_r19 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", row1_r19.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", row1_r19.name, " ");
  }
}
function SubBookingComponent_option_62_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dp_r20 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", dp_r20.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](dp_r20.name);
  }
}
function SubBookingComponent_div_81_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r22 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", row_r22.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](row_r22.name);
  }
}
function SubBookingComponent_div_81_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 104)(1, "label", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Credit party");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "select", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SubBookingComponent_div_81_Template_select_change_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r24);
      const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r23.onCompanySelect($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "option", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Select credit party");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](6, SubBookingComponent_div_81_option_6_Template, 2, 2, "option", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r13.companyList);
  }
}
function SubBookingComponent_tr_106_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const pack_r30 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", pack_r30.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](pack_r30.name);
  }
}
function SubBookingComponent_tr_106_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "button", 115);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function SubBookingComponent_tr_106_button_17_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r32);
      const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r31.addOrderItem());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, " Add + ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function SubBookingComponent_tr_106_a_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "a", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function SubBookingComponent_tr_106_a_18_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r35);
      const i_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().index;
      const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r33.removeBarcodeData(i_r26));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](1, "i", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function SubBookingComponent_tr_106_Template(rf, ctx) {
  if (rf & 1) {
    const _r37 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "tr", 106)(1, "td")(2, "input", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("input", function SubBookingComponent_tr_106_Template_input_input_2_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r37);
      const i_r26 = restoredCtx.index;
      const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r36.calculateTotal(i_r26));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "td")(4, "select", 108)(5, "option", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6, "Select Package Type");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](7, SubBookingComponent_tr_106_option_7_Template, 2, 2, "option", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](9, "input", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](11, "input", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "td")(13, "input", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("input", function SubBookingComponent_tr_106_Template_input_input_13_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r37);
      const i_r26 = restoredCtx.index;
      const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r38.calculateTotal(i_r26));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](15, "input", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](17, SubBookingComponent_tr_106_button_17_Template, 2, 0, "button", 113);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](18, SubBookingComponent_tr_106_a_18_Template, 2, 0, "a", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const i_r26 = ctx.index;
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroupName", i_r26);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r14.packdata)("ngForTrackBy", ctx_r14.optionName);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", i_r26 === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", i_r26 > 0);
  }
}
function SubBookingComponent_ul_148_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "li", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function SubBookingComponent_ul_148_li_1_Template_li_click_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r42);
      const user_r40 = restoredCtx.$implicit;
      const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r41.selectUser(user_r40));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const user_r40 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"](" ", user_r40.name, " ");
  }
}
function SubBookingComponent_ul_148_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ul", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, SubBookingComponent_ul_148_li_1_Template, 2, 1, "li", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r15.userList);
  }
}
function SubBookingComponent_div_199_span_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const booking_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.senderAddress);
  }
}
function SubBookingComponent_div_199_span_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const booking_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.receiverAddress);
  }
}
function SubBookingComponent_div_199_tr_51_small_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r53 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](item_r53.contains);
  }
}
function SubBookingComponent_div_199_tr_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "tr")(1, "td")(2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](4, SubBookingComponent_div_199_tr_51_small_4_Template, 2, 1, "small", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](9, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](12, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r53 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](item_r53.packageType);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", item_r53.contains);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](item_r53.quantity);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](9, 5, item_r53.unitPrice, "INR"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](12, 8, item_r53.totalPrice, "INR"));
  }
}
function SubBookingComponent_div_199_ng_container_57_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "To Pay");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
}
function SubBookingComponent_div_199_ng_container_58_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Free of charge");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
}
function SubBookingComponent_div_199_ng_container_59_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const booking_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](2, 1, booking_r43.bookingType));
  }
}
function SubBookingComponent_div_199_span_60_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const booking_r43 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.agent);
  }
}
function SubBookingComponent_div_199_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 121)(1, "section", 122)(2, "div")(3, "span", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Pickup");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "span", 124);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10, "\u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "div")(12, "span", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, "Drop-off");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "div", 125)(19, "section")(20, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](21, "Sender");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](26, SubBookingComponent_div_199_span_26_Template, 2, 1, "span", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](27, "section")(28, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](29, "Receiver");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](31);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](32, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](33);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](34, SubBookingComponent_div_199_span_34_Template, 2, 1, "span", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](35, "section", 127)(36, "h3", 128);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](37, "Packages");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](38, "div", 129)(39, "table", 130)(40, "thead")(41, "tr")(42, "th", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](43, "Package");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](44, "th", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](45, "Qty");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](46, "th", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](47, "Unit price");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](48, "th", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](49, "Subtotal");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](50, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](51, SubBookingComponent_div_199_tr_51_Template, 13, 11, "tr", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](52, "section", 133)(53, "div")(54, "span", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](55, "Payment type");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](56, "strong", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](57, SubBookingComponent_div_199_ng_container_57_Template, 2, 0, "ng-container", 135);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](58, SubBookingComponent_div_199_ng_container_58_Template, 2, 0, "ng-container", 135);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](59, SubBookingComponent_div_199_ng_container_59_Template, 3, 3, "ng-container", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](60, SubBookingComponent_div_199_span_60_Template, 2, 1, "span", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](61, "div", 137)(62, "span", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](63, "Grand total");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](64, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](65);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](66, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const booking_r43 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.fromCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.pickUpBranchName);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.toCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.dropBranchName);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.senderName);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.senderMobile);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", booking_r43.senderAddress);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.receiverName);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](booking_r43.receiverMobile);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", booking_r43.receiverAddress);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", booking_r43.packages);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngSwitch", booking_r43.bookingType);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngSwitchCase", "toPay");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngSwitchCase", "FOC");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", booking_r43.bookingType === "credit" && booking_r43.agent);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](66, 16, booking_r43.bookingType === "FOC" ? 0 : booking_r43.grandTotal, "INR"));
  }
}
class SubBookingComponent {
  loadBookingOptions() {
    if (this.packageLoading || this.dispatchLoading) return;
    this.packageLoading = true;
    this.dispatchLoading = true;
    this.packageError = '';
    this.dispatchError = '';
    this.api.GetPAckagesType().subscribe({
      next: res => {
        this.packdata = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
        this.packageLoading = false;
        if (!this.packdata.length) this.packageError = 'No package types added. Ask your Company Admin to add them.';
      },
      error: () => {
        this.packageLoading = false;
        this.packageError = 'Package types could not load. Select Refresh lists to retry.';
      }
    });
    this.admin.GetDispatchtypeData().subscribe({
      next: res => {
        this.dptype = Array.isArray(res) ? res : Array.isArray(res?.data) ? res.data : [];
        this.dispatchLoading = false;
        if (!this.dptype.length) this.dispatchError = 'No dispatch types added. Ask your Company Admin to add them.';
      },
      error: () => {
        this.dispatchLoading = false;
        this.dispatchError = 'Dispatch types could not load. Select Refresh lists to retry.';
      }
    });
  }
  constructor(fb, api, toastr, router, admin, logisticsApi) {
    this.fb = fb;
    this.api = api;
    this.toastr = toastr;
    this.router = router;
    this.admin = admin;
    this.logisticsApi = logisticsApi;
    this.optionName = (_, option) => option.name;
    this.packageLoading = false;
    this.dispatchLoading = false;
    this.packageError = '';
    this.dispatchError = '';
    this.showTable = false;
    this.bdata = [];
    this.bookingSuccess = false;
    this.packdata = [];
    this.sdata = 0;
    this.searchTerm = ''; // For binding with input field
    this.searchResult = [];
    this.idselectmsg = '';
    this.regname = [];
    this.errorMessage = '';
    this.userList = [];
    this.showDropdown = true;
    this.dptype = [];
    this.showModal = false;
    this.pickupBranches = [];
    this.pickupError = '';
    this.form = this.fb.group({
      fromCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      toCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      pickUpBranch: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      dropBranch: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      dispatchType: [''],
      bookingType: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      senderName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      senderMobile: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      senderAddress: [''],
      senderGST: [''],
      receiverName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      receiverMobile: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      receiverAddress: [''],
      receiverGst: [''],
      serviceCharges: [0],
      hamaliCharges: [0],
      doorDeliveryCharges: [0],
      doorPickupCharges: [0],
      valueOfGoods: [''],
      grandTotal: [''],
      agent: [''],
      packages: this.fb.array([])
    });
    this.form1 = this.fb.group({
      fromCity: [''],
      toCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required]
    });
  }
  ngOnInit() {
    this.getAllCompany();
    // const id = this.activate.snapshot.paramMap.get('id');
    this.api.GetCities().subscribe(res => {
      this.citydata = res;
    });
    //get Packages
    this.loadBookingOptions();
    void this.loadPickupBranches();
    this.addOrderItem();
    this.form.get('bookingType')?.valueChanges.subscribe(value => {
      if (value !== 'credit') {
        this.form.patchValue({
          agent: '',
          senderName: '',
          senderMobile: '',
          senderAddress: '',
          senderGST: ''
        });
      }
    });
  }
  ngAfterViewInit() {
    setTimeout(() => {
      // Initialize Select2 for To City
      $(this.selectElem2.nativeElement).select2();
      $(this.selectElem2.nativeElement).on('select2:select', event => {
        const selectedToCity = event.params.data.id;
        this.form.patchValue({
          toCity: selectedToCity
        });
        this.onTocitySelect({
          target: {
            value: selectedToCity
          }
        });
      });
      // Initialize Select2 for Drop Branch
      $(this.droupbranch.nativeElement).select2();
      $(this.droupbranch.nativeElement).on('select2:select', event => {
        const selectedDropBranch = event.params.data.id;
        this.form.patchValue({
          dropBranch: selectedDropBranch
        });
      });
    }, 0);
  }
  get pickupBranch() {
    return this.pickupBranches.find(branch => branch.branchUniqueId === this.form.value.pickUpBranch);
  }
  loadPickupBranches() {
    var _this = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const result = yield _this.logisticsApi.get('/workspace/pickup-branches');
        _this.pickupBranches = result.branches;
        const mainBranch = result.branches.find(branch => branch.branchUniqueId === result.defaultBranchCode);
        _this.form.patchValue({
          fromCity: mainBranch?.city || '',
          pickUpBranch: mainBranch?.branchUniqueId || ''
        });
        _this.pickupError = mainBranch ? '' : 'No pickup branches are available in your assigned city. Contact your company admin.';
        if (mainBranch && _this.form.value.toCity) _this.fetchServiceCharges();
      } catch (error) {
        _this.pickupBranches = [];
        _this.form.patchValue({
          fromCity: '',
          pickUpBranch: ''
        });
        _this.pickupError = _this.logisticsApi.error(error);
      }
    })();
  }
  fetchServiceCharges() {
    const fromCity = this.form.get('fromCity')?.value;
    const toCity = this.form.get('toCity')?.value;
    if (fromCity && toCity) {
      this.api.FilterBookingServiceCharges({
        fromCity,
        toCity
      }).subscribe(res => {
        if (res && res.length > 0) {
          const chargeData = res[0]; // First item in the array
          this.sdata = chargeData.serviceCharge || 0;
          // Update form with service charges and recalculate total
          this.form.patchValue({
            serviceCharges: this.sdata
          });
          this.calculateGrandTotal();
        } else {
          console.warn('No service charge found for the given cities.');
          this.form.patchValue({
            serviceCharges: 0
          });
          this.calculateGrandTotal();
        }
      }, error => {
        console.error('Error fetching service charges:', error);
      });
    } else {
      console.warn('Both fromCity and toCity must be selected.');
    }
  }
  onTocitySelect(event) {
    const cityName = event.target.value;
    if (cityName) {
      this.api.GetBranchbyCity(cityName).subscribe(res => {
        this.tbcdata = res;
        this.fetchServiceCharges(); // Fetch service charges
      }, error => {
        console.error('Error fetching branches:', error);
      });
    } else {
      this.tbcdata = [];
    }
  }
  get packages() {
    return this.form.get('packages');
  }
  addOrderItem() {
    this.packages.push(this.fb.group({
      quantity: [1, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      packageType: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      unitPrice: [0, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      contains: [''],
      weight: [],
      totalPrice: [0]
    }));
    this.calculateGrandTotal();
  }
  removeBarcodeData(index) {
    this.packages.removeAt(index);
    this.calculateGrandTotal();
  }
  calculateTotal(index) {
    const packageArray = this.form.get('packages');
    const packageForm = packageArray.at(index);
    const quantity = packageForm.get('quantity')?.value || 0;
    const unitPrice = packageForm.get('unitPrice')?.value || 0;
    const totalPrice = quantity * unitPrice;
    packageForm.get('totalPrice')?.setValue(totalPrice);
    this.calculateGrandTotal();
  }
  calculateGrandTotal() {
    const packageArray = this.form.get('packages');
    // Calculate total price from all packages
    let totalValue = 0;
    packageArray.controls.forEach(pkg => {
      totalValue += pkg.get('totalPrice')?.value || 0;
    });
    // Get charges from form inputs
    const serviceCharges = this.form.get('serviceCharges')?.value || 0;
    const hamaliCharges = this.form.get('hamaliCharges')?.value || 0;
    const doorDeliveryCharges = this.form.get('doorDeliveryCharges')?.value || 0;
    const doorPickupCharges = this.form.get('doorPickupCharges')?.value || 0;
    // Calculate Grand Total
    const grandTotal = totalValue + serviceCharges + hamaliCharges + doorDeliveryCharges + doorPickupCharges;
    // Update Grand Total without triggering another event
    this.form.get('grandTotal')?.setValue(grandTotal, {
      emitEvent: false
    });
  }
  // openPreviewModal() {
  //   if (this.form.valid) {
  //     this.modelData = { ...this.form.value };  // Copy form values into modelData
  //   } else {
  //     this.toastr.warning("Please fill all required fields", "Warning");
  //   }
  // }
  openPreviewModal() {
    if (this.form.valid) {
      const orderDataToSend = this.packages.value.map(item => ({
        quantity: item.quantity,
        packageType: item.packageType,
        contains: item.contains,
        weight: item.weight,
        unitPrice: item.unitPrice,
        totalPrice: item.totalPrice
      }));
      const pickupBranchId = this.form.value.pickUpBranch;
      const dropBranchId = this.form.value.dropBranch;
      const pickupBranchName = this.pickupBranch?.name || "N/A";
      const dropBranchName = this.tbcdata.find(b => b.branchUniqueId === dropBranchId)?.name || "N/A";
      this.modelData = {
        fromCity: this.form.value.fromCity,
        toCity: this.form.value.toCity,
        pickUpBranch: pickupBranchId,
        dropBranch: dropBranchId,
        pickUpBranchName: pickupBranchName,
        dropBranchName: dropBranchName,
        dispatchType: this.form.value.dispatchType,
        bookingType: this.form.value.bookingType,
        senderName: this.form.value.senderName,
        senderMobile: this.form.value.senderMobile,
        senderAddress: this.form.value.senderAddress,
        senderGst: this.form.value.senderGST || "",
        receiverName: this.form.value.receiverName,
        receiverMobile: this.form.value.receiverMobile,
        receiverAddress: this.form.value.receiverAddress,
        receiverGst: this.form.value.receiverGST || "",
        packages: orderDataToSend,
        serviceCharges: this.form.value.serviceCharges,
        hamaliCharges: this.form.value.hamaliCharges,
        doorDeliveryCharges: this.form.value.doorDeliveryCharges,
        doorPickupCharges: this.form.value.doorPickupCharges,
        valueOfGoods: this.form.value.valueOfGoods,
        grandTotal: this.form.value.grandTotal,
        agent: this.form.value.agent
      };
      // Then open modal using Bootstrap JS if needed (or it's already bound by button trigger)
    } else {
      this.toastr.warning("Please fill all required fields before previewing.", "Form Incomplete");
    }
  }
  confirmBooking() {
    try {
      if (this.form.valid) {
        const orderDataToSend = this.packages.value.map(item => ({
          quantity: item.quantity,
          packageType: item.packageType,
          contains: item.contains,
          weight: item.weight,
          unitPrice: item.unitPrice,
          totalPrice: item.totalPrice
        }));
        const pickupBranchId = this.form.value.pickUpBranch;
        const dropBranchId = this.form.value.dropBranch;
        // Find branch names by ID
        const pickupBranchName = this.pickupBranch?.name || "N/A";
        const dropBranchName = this.tbcdata.find(b => b.branchUniqueId === dropBranchId)?.name || "N/A";
        const val = {
          fromCity: this.form.value.fromCity,
          toCity: this.form.value.toCity,
          pickUpBranchName: pickupBranchName,
          dropBranchName: dropBranchName,
          pickUpBranch: pickupBranchId || "N/A",
          dropBranch: dropBranchId,
          dispatchType: this.form.value.dispatchType,
          bookingType: this.form.value.bookingType,
          senderName: this.form.value.senderName,
          senderMobile: this.form.value.senderMobile,
          senderAddress: this.form.value.senderAddress,
          senderGst: this.form.value.senderGST || "",
          receiverName: this.form.value.receiverName,
          receiverMobile: this.form.value.receiverMobile,
          receiverAddress: this.form.value.receiverAddress,
          receiverGst: this.form.value.receiverGST || "",
          packages: orderDataToSend,
          serviceCharges: this.form.value.serviceCharges,
          hamaliCharges: this.form.value.hamaliCharges,
          doorDeliveryCharges: this.form.value.doorDeliveryCharges,
          doorPickupCharges: this.form.value.doorPickupCharges,
          valueOfGoods: this.form.value.valueOfGoods,
          grandTotal: this.form.value.grandTotal,
          agent: this.form.value.agent
        };
        this.modelData = val;
        this.api.createBooking(val).subscribe(response => {
          this.gdata = response.data;
          this.billing?.load();
          this.toastr.success("Parcel Booked Successfully", "Success");
          // Reload profile data and reset form
          void this.loadPickupBranches();
          this.form.reset();
          this.packages.clear();
          // Navigate to print and reload
          this.router.navigateByUrl(`/printgrn/${this.gdata.grnNo}`).then(() => {
            window.location.reload();
          });
        }, error => {
          console.error("❌ API error during booking:", error);
          this.toastr.error(error.error?.message || "Failed to book parcel. Try again.", error.status === 402 ? "Upgrade required" : "API Error");
        });
      } else {
        this.toastr.warning("Please fill all required fields", "Validation Failed");
      }
    } catch (error) {
      console.error("❌ Unexpected error during booking:", error);
      this.toastr.error("Unexpected error occurred. Please contact support.", "Error");
    }
  }
  searchUser() {
    const searchTerm = this.form.get('senderName')?.value?.trim();
    if (searchTerm) {
      this.api.searchUser(searchTerm).subscribe(res => {
        this.userList = res.length ? res : [];
        this.showDropdown = !!this.userList.length;
      }, err => {
        console.error('Search Error:', err);
        this.userList = [];
        this.showDropdown = false;
      });
    } else {
      this.userList = [];
      this.showDropdown = false;
    }
  }
  selectUser(user) {
    this.form.patchValue({
      senderName: user.name,
      senderMobile: user.phone,
      senderAddress: user.address,
      senderGST: user.gst
    });
    this.showDropdown = false;
  }
  hideDropdown() {
    setTimeout(() => {
      this.showDropdown = false;
    }, 200); // Small delay to allow selection click
  }

  toggleSameAsSender(event) {
    if (event.target.checked) {
      this.form.patchValue({
        receiverName: this.form.value.senderName,
        receiverMobile: this.form.value.senderMobile,
        receiverAddress: this.form.value.senderAddress,
        receiverGST: this.form.value.senderGST
      });
    } else {
      this.form.patchValue({
        receiverName: '',
        receiverMobile: '',
        receiverAddress: '',
        receiverGST: ''
      });
    }
  }
  getAllCompany() {
    this.api.listCreditParties().subscribe(res => {
      this.companyList = res.data;
    }, err => {
      console.error('Error fetching company data:', err);
    });
  }
  onCompanySelect(event) {
    const selectedCompanyName = event.target.value;
    const selectedCompany = this.companyList.find(company => company.name === selectedCompanyName);
    if (selectedCompany) {
      this.form.patchValue({
        senderName: selectedCompany.senderName || '',
        senderMobile: selectedCompany.senderMobile || '',
        senderAddress: selectedCompany.address || '',
        senderGST: selectedCompany.gst || ''
      });
    }
  }
  static {
    this.ɵfac = function SubBookingComponent_Factory(t) {
      return new (t || SubBookingComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_6__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_11__.ToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_12__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_7__.AdminService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_logistics_logistics_api_service__WEBPACK_IMPORTED_MODULE_8__.LogisticsApi));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
      type: SubBookingComponent,
      selectors: [["app-sub-booking"]],
      viewQuery: function SubBookingComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuery"](_shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_4__.BillingComponent, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuery"](_c1, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵviewQuery"](_c2, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵloadQuery"]()) && (ctx.billing = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵloadQuery"]()) && (ctx.selectElem2 = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵloadQuery"]()) && (ctx.droupbranch = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵloadQuery"]()) && (ctx.Company = _t.first);
        }
      },
      hostBindings: function SubBookingComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("focus", function SubBookingComponent_focus_HostBindingHandler() {
            return ctx.loadBookingOptions();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresolveWindow"]);
        }
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵStandaloneFeature"]],
      decls: 207,
      vars: 26,
      consts: [[3, "pickupWalletBranch"], [1, "container", "mb-2"], [1, "d-flex", "align-items-center", "justify-content-end", "gap-2"], ["class", "text-muted", 4, "ngIf"], ["type", "button", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "disabled", "click"], ["class", "text-danger small mb-1", "role", "alert", 4, "ngIf"], [1, "container"], [3, "embedded"], [1, "text-center", 2, "color", "#3C3C3C", "font-size", "20px", "font-family", "Poppins", "font-weight", "500", "text-decoration", "underline", "word-wrap", "break-word"], [1, "container", "d-flex", "justify-content-end", "mt-2"], ["routerLink", "/courier-booking", 1, "btn", "btn-outline-primary"], [1, "container", "mt-4"], [1, "card", "p-4"], [3, "formGroup"], [1, "cn-form-section", 2, "border-top", "0", "margin-top", "0", "padding-top", "0"], [1, "section-number"], ["class", "alert alert-success alert-dismissible fade show", "role", "alert", 4, "ngIf"], [1, "row"], [1, "col-md-4"], ["for", "sub-booking-from-city", 1, "form-label", "form-after"], ["id", "sub-booking-from-city", "formControlName", "fromCity", "readonly", "", 1, "form-control"], ["for", "sub-booking-pickup-branch", 1, "form-label", "form-after"], ["id", "sub-booking-pickup-branch", "formControlName", "pickUpBranch", 1, "form-select"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["class", "text-danger small", "role", "alert", 4, "ngIf"], [1, "form-label", "form-after"], ["formControlName", "toCity", 1, "form-select", "form-select-sm", 3, "routeOrigin"], ["selectElem2", ""], ["value", "", "selected", ""], ["formControlName", "dropBranch", 1, "form-select", "form-select-sm"], ["droupbranch", ""], [1, "form-label"], ["formControlName", "dispatchType", 1, "form-select", "form-select-sm"], ["dispatchtype", ""], [3, "value", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["formControlName", "bookingType", 1, "form-select", "form-select-sm"], ["bookingtype", ""], ["value", "paid"], ["value", "toPay"], ["value", "credit"], ["value", "CLR"], ["value", "FOC"], ["class", "mt-2", 4, "ngIf"], [1, "cn-form-section"], ["formArrayName", "packages"], [1, "table-responsive"], [1, "table", "table-striped"], [1, "form-after"], [3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "booking-charges"], [1, "charge-field"], ["for", "booking-tax"], ["id", "booking-tax", "type", "number", "readonly", "", 1, "form-control"], ["for", "booking-service"], ["id", "booking-service", "type", "number", "formControlName", "serviceCharges", 1, "form-control", 3, "value", "input"], ["for", "booking-hamali"], ["id", "booking-hamali", "type", "number", "formControlName", "hamaliCharges", 1, "form-control", 3, "input"], ["for", "booking-delivery"], ["id", "booking-delivery", "type", "number", "formControlName", "doorDeliveryCharges", 1, "form-control", 3, "input"], ["for", "booking-pickup"], ["id", "booking-pickup", "type", "number", "formControlName", "doorPickupCharges", 1, "form-control", 3, "input"], ["for", "booking-value"], ["id", "booking-value", "type", "number", "formControlName", "valueOfGoods", 1, "form-control"], [1, "charge-field", "charge-total"], ["for", "booking-total"], ["id", "booking-total", "type", "number", "formControlName", "grandTotal", "readonly", "", 1, "form-control"], [1, "container", "mt-0"], [1, "col-lg-12"], [1, "row", "mt-3"], [1, "col-md-3"], ["type", "text", "formControlName", "senderName", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange", "input", "blur"], ["class", "dropdown-menu show", 4, "ngIf"], ["formControlName", "senderMobile", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "senderAddress", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "senderGST", 1, "form-control", "form-select-sm"], [1, "form-check", "mt-0"], ["type", "checkbox", "id", "sameAsSender", 1, "form-check-input", 3, "change"], ["for", "sameAsSender", 1, "form-check-label"], [1, "row", "mt-0"], ["type", "text", "formControlName", "receiverName", 1, "form-control", "form-select-sm"], ["formControlName", "receiverMobile", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "receiverAddress", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "receiverGst", 1, "form-control", "form-select-sm"], [1, "col-md-10"], [1, "col-md-5", "pt-1"], [1, "d-grid", "gap-2", "col-12", "mx-auto", "mt-4"], ["id", "exampleModal", "tabindex", "-1", "aria-labelledby", "exampleModalLabel", "aria-hidden", "true", 1, "modal", "fade", "booking-preview"], [1, "modal-dialog", "modal-lg", "modal-dialog-centered", "modal-dialog-scrollable"], [1, "modal-content"], [1, "modal-header"], ["id", "exampleModalLabel", 1, "modal-title"], ["type", "button", "data-bs-dismiss", "modal", "aria-label", "Close", 1, "btn-close"], ["class", "modal-body", 4, "ngIf"], [1, "modal-footer"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn", "btn-secondary"], ["type", "button", 1, "btn", "btn-primary", 3, "disabled", "click"], ["type", "button", "data-bs-target", "#exampleModal", 1, "btn", "btn-primary", 3, "click"], [1, "text-muted"], ["role", "alert", 1, "text-danger", "small", "mb-1"], ["role", "alert", 1, "alert", "alert-success", "alert-dismissible", "fade", "show"], ["type", "button", "data-bs-dismiss", "alert", "aria-label", "Close", 1, "btn-close"], [3, "value"], ["role", "alert", 1, "text-danger", "small"], [1, "mt-2"], ["formControlName", "agent", 1, "form-select", "form-select-sm", 3, "change"], [3, "formGroupName"], ["type", "number", "formControlName", "quantity", 1, "form-control", "form-select-sm", 3, "input"], ["formControlName", "packageType", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "contains", 1, "form-control", "form-select-sm"], ["type", "number", "formControlName", "weight", 1, "form-control", "form-select-sm"], ["type", "number", "formControlName", "unitPrice", 1, "form-control", "form-select-sm", 3, "input"], ["type", "number", "formControlName", "totalPrice", "readonly", "", 1, "form-control", "form-select-sm"], ["type", "button", "class", "btn btn-success btn-sm", 3, "click", 4, "ngIf"], ["class", "text-white", "style", "cursor: pointer;", 3, "click", 4, "ngIf"], ["type", "button", 1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "text-white", 2, "cursor", "pointer", 3, "click"], [1, "fa", "fa-trash"], [1, "dropdown-menu", "show"], ["class", "dropdown-item", 3, "click", 4, "ngFor", "ngForOf"], [1, "dropdown-item", 3, "click"], [1, "modal-body"], ["aria-label", "Shipment route", 1, "preview-route"], [1, "preview-caption"], ["aria-hidden", "true", 1, "preview-arrow"], [1, "preview-contacts"], [4, "ngIf"], ["aria-labelledby", "preview-packages"], ["id", "preview-packages"], [1, "preview-table-wrap"], [1, "preview-table"], ["scope", "col"], [4, "ngFor", "ngForOf"], ["aria-label", "Booking total", 1, "preview-total"], [3, "ngSwitch"], [4, "ngSwitchCase"], [4, "ngSwitchDefault"], [1, "preview-amount"]],
      template: function SubBookingComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "app-header", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](3, SubBookingComponent_small_3_Template, 2, 0, "small", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function SubBookingComponent_Template_button_click_4_listener() {
            return ctx.loadBookingOptions();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Refresh lists");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](6, SubBookingComponent_p_6_Template, 2, 1, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](7, SubBookingComponent_p_7_Template, 2, 1, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](9, "app-billing");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](11, "app-search-grn-number", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "h4", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, "Parcel Booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "div", 9)(15, "a", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, "Book with Delhivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "div", 11)(18, "div", 12)(19, "form", 13)(20, "div", 14)(21, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](22, "01");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](23, "Shipment route & booking details");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](24, SubBookingComponent_div_24_Template, 3, 0, "div", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](25, "div", 17)(26, "div", 18)(27, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](28, "From City");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](29, "input", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "div", 18)(31, "label", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](32, "Pickup Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](33, "select", 22)(34, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](35, "Select pickup branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](36, SubBookingComponent_option_36_Template, 2, 3, "option", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](37, SubBookingComponent_p_37_Template, 2, 1, "p", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](38, "div", 18)(39, "label", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](40, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](41, "select", 27, 28)(43, "option", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](44, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](45, SubBookingComponent_option_45_Template, 2, 2, "option", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](46, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](47, "div", 18)(48, "label", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](49, "Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](50, "select", 30, 31)(52, "option", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](53, "Select Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](54, SubBookingComponent_option_54_Template, 2, 2, "option", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](55, "div", 18)(56, "label", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](57, "Dispatch Type ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](58, "select", 33, 34)(60, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](61, "Select Dispatch Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](62, SubBookingComponent_option_62_Template, 2, 2, "option", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](63, "div", 18)(64, "label", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](65, "Booking Type ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](66, "select", 36, 37)(68, "option", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](69, "Select Booking Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](70, "option", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](71, "Paid");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](72, "option", 39);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](73, "To Pay");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](74, "option", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](75, "Credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](76, "option", 41);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](77, "CLR");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](78, "option", 42);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](79, "Free of Cost");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](80, "div", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](81, SubBookingComponent_div_81_Template, 7, 1, "div", 43);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](82, "div", 44)(83, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](84, "02");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](85, "Package details");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](86, "div", 45)(87, "div", 46)(88, "table", 47)(89, "thead")(90, "tr")(91, "th", 48);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](92, "Qty");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](93, "th", 48);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](94, "Package");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](95, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](96, "Contains");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](97, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](98, "Weight");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](99, "th", 48);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](100, "Unit Price");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](101, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](102, "Total Price");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](103, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](104, "Action");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](105, "tbody");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](106, SubBookingComponent_tr_106_Template, 19, 5, "tr", 49);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](107, "div", 44)(108, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](109, "03");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](110, "Charges & payment summary");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](111, "div", 50)(112, "div", 51)(113, "label", 52);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](114, "GST");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](115, "input", 53);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](116, "div", 51)(117, "label", 54);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](118, "Service charges");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](119, "input", 55);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("input", function SubBookingComponent_Template_input_input_119_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](120, "div", 51)(121, "label", 56);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](122, "Hamali charges");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](123, "input", 57);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("input", function SubBookingComponent_Template_input_input_123_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](124, "div", 51)(125, "label", 58);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](126, "Door delivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](127, "input", 59);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("input", function SubBookingComponent_Template_input_input_127_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](128, "div", 51)(129, "label", 60);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](130, "Door pickup");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](131, "input", 61);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("input", function SubBookingComponent_Template_input_input_131_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](132, "div", 51)(133, "label", 62);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](134, "Value of goods");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](135, "input", 63);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](136, "div", 64)(137, "label", 65);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](138, "Grand total");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](139, "input", 66);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](140, "div", 67)(141, "div", 17)(142, "div", 68)(143, "div", 69)(144, "div", 70)(145, "label", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](146, "Sender Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](147, "input", 71);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngModelChange", function SubBookingComponent_Template_input_ngModelChange_147_listener($event) {
            return ctx.searchTerm = $event;
          })("input", function SubBookingComponent_Template_input_input_147_listener() {
            return ctx.searchUser();
          })("blur", function SubBookingComponent_Template_input_blur_147_listener() {
            return ctx.hideDropdown();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](148, SubBookingComponent_ul_148_Template, 2, 1, "ul", 72);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](149, "div", 70)(150, "label", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](151, "Sender Mobile Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](152, "input", 73);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](153, "div", 70)(154, "label", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](155, "Sender Address");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](156, "input", 74);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](157, "div", 70)(158, "label", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](159, "Sender GST No(0)");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](160, "input", 75);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](161, "div", 76)(162, "input", 77);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("change", function SubBookingComponent_Template_input_change_162_listener($event) {
            return ctx.toggleSameAsSender($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](163, "label", 78);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](164, " Same as Receiver Details ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](165, "div", 79)(166, "div", 70)(167, "label", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](168, "Receiver Name ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](169, "input", 80);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](170, "div", 70)(171, "label", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](172, "Receiver Mobile Number ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](173, "input", 81);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](174, "div", 70)(175, "label", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](176, "Receiver Address ");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](177, "input", 82);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](178, "div", 70)(179, "label", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](180, "Receiver GST No(0)");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](181, "input", 83);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](182, "div", 17)(183, "div", 84)(184, "div", 17)(185, "div", 84)(186, "div", 17)(187, "div", 85)(188, "div", 86)(189, "div", 87)(190, "div", 88)(191, "div", 89)(192, "div", 90)(193, "div")(194, "h2", 91);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](195, "Review booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](196, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](197, "Check the shipment and charges before confirming.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](198, "button", 92);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](199, SubBookingComponent_div_199_Template, 67, 19, "div", 93);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](200, "div", 94)(201, "button", 95);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](202, "Edit details");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](203, "button", 96);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function SubBookingComponent_Template_button_click_203_listener() {
            return ctx.confirmBooking();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](204, "Confirm booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](205, "button", 97);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function SubBookingComponent_Template_button_click_205_listener() {
            return ctx.openPreviewModal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](206, "Review booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()()()()()()()()();
        }
        if (rf & 2) {
          let tmp_15_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("pickupWalletBranch", ctx.form.value.pickUpBranch || null);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.packageLoading || ctx.dispatchLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx.packageLoading || ctx.dispatchLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.dispatchError);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.packageError);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("embedded", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.bookingSuccess);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx.pickupBranches);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.pickupError);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("routeOrigin", ctx.form.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](46, 23, ctx.citydata, ctx.form.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx.dptype)("ngForTrackBy", ctx.optionName);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ((tmp_15_0 = ctx.form.get("bookingType")) == null ? null : tmp_15_0.value) === "credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](25);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx.packages.controls);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpropertyInterpolate"]("value", ctx.sdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](28);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngModel", ctx.searchTerm);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.showDropdown && ctx.userList.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](51);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.modelData);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", !ctx.form.valid || !ctx.modelData);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("data-bs-toggle", ctx.form.valid ? "modal" : null);
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.OtherRouteCitiesPipe, _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_5__.DomesticPhoneDirective, _shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_4__.BillingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_13__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgSwitch, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgSwitchCase, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgSwitchDefault, _angular_common__WEBPACK_IMPORTED_MODULE_13__.TitleCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_13__.CurrencyPipe, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_10__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_10__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroupName, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormArrayName, _angular_router__WEBPACK_IMPORTED_MODULE_12__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_12__.RouterLink, _Branch_Widgets_search_grn_number_search_grn_number_component__WEBPACK_IMPORTED_MODULE_2__.SearchGrnNumberComponent, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_3__.HeaderComponent],
      styles: [".form-after[_ngcontent-%COMP%]::after {\n  content: \" *\";\n  color: red;\n  font-weight: bold;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  color: #3C3C3C;\n  font-size: 15.17px;\n  font-family: Poppins;\n  font-weight: 500;\n  word-wrap: break-word;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n\n\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important; \n\n  color: white !important;\n}\n\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #2B478B !important; \n\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   .highlight-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #354F9E !important; \n\n  font-weight: bold;\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  color: black;\n}\n\n\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\ntd[_ngcontent-%COMP%] {\n  background: #8FA0C4;\n  color: white;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  background: #143374;\n  color: white;\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n  text-align: center;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(odd) {\n  background-color: #2B478B !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #3C5898 !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  background-color: #B0C4DE !important;\n  border: none;\n  color: black;\n  text-align: center;\n}\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\n.done[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n}\n\n.form-control[_ngcontent-%COMP%], .btn[_ngcontent-%COMP%] {\n  border-radius: 5px;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 15px;\n  }\n  .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  border-color: #143374 !important;\n}\n\n.select2-container[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  height: 34px !important;\n}\n\n.select2-container--default[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  border: 1px solid #ccc !important;\n  border-radius: 0px !important;\n}\n\n.booking-preview[_ngcontent-%COMP%] {\n  color: #172c44;\n}\n.booking-preview[_ngcontent-%COMP%]   .modal-title[_ngcontent-%COMP%] {\n  font-size: 1.35rem;\n  font-weight: 750;\n}\n.booking-preview[_ngcontent-%COMP%]   .modal-header[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0.25rem 0 0;\n  color: #506278;\n  font-size: 0.9rem;\n}\n.booking-preview[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 1rem;\n  padding: 1.25rem;\n}\n.booking-preview[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  margin: 0 0 0.5rem;\n  font-size: 0.95rem;\n  font-weight: 700;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-route[_ngcontent-%COMP%], .booking-preview[_ngcontent-%COMP%]   .preview-contacts[_ngcontent-%COMP%], .booking-preview[_ngcontent-%COMP%]   .preview-total[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.75rem;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-route[_ngcontent-%COMP%], .booking-preview[_ngcontent-%COMP%]   .preview-total[_ngcontent-%COMP%] {\n  border: 1px solid #cfdfdc;\n  border-radius: 0.75rem;\n  padding: 0.9rem 1rem;\n  align-items: center;\n  background: #eef7f5;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-route[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 1fr) auto minmax(0, 1fr);\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-arrow[_ngcontent-%COMP%] {\n  color: #137269;\n  font-size: 1.25rem;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-caption[_ngcontent-%COMP%] {\n  color: #445e68;\n  font-size: 0.78rem;\n  font-weight: 650;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-route[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%], .booking-preview[_ngcontent-%COMP%]   .preview-contacts[_ngcontent-%COMP%]   section[_ngcontent-%COMP%], .booking-preview[_ngcontent-%COMP%]   .preview-total[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: grid;\n  gap: 0.2rem;\n  overflow-wrap: anywhere;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-contacts[_ngcontent-%COMP%] {\n  grid-template-columns: repeat(2, minmax(0, 1fr));\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-contacts[_ngcontent-%COMP%]   section[_ngcontent-%COMP%] {\n  padding: 0.8rem;\n  border: 1px solid #dce5ee;\n  border-radius: 0.75rem;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-contacts[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  color: #506278;\n  font-size: 0.86rem;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-table-wrap[_ngcontent-%COMP%] {\n  overflow-x: auto;\n  border: 1px solid #dce5ee;\n  border-radius: 0.65rem;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font-size: 0.88rem;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], .booking-preview[_ngcontent-%COMP%]   .preview-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 0.65rem 0.7rem;\n  text-align: right;\n  white-space: nowrap;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%]:first-child, .booking-preview[_ngcontent-%COMP%]   .preview-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:first-child {\n  width: 100%;\n  text-align: left;\n  white-space: normal;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f2f6fa;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]    + tr[_ngcontent-%COMP%] {\n  border-top: 1px solid #dce5ee;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-table[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  color: #506278;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-total[_ngcontent-%COMP%] {\n  grid-template-columns: minmax(0, 1fr) auto;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-amount[_ngcontent-%COMP%] {\n  text-align: right;\n}\n.booking-preview[_ngcontent-%COMP%]   .preview-amount[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  color: #0d5c55;\n  font-size: 1.4rem;\n}\n@media (max-width: 420px) {\n  .booking-preview[_ngcontent-%COMP%]   .modal-body[_ngcontent-%COMP%] {\n    padding: 0.75rem;\n  }\n  .booking-preview[_ngcontent-%COMP%]   .preview-contacts[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvY29tcG9uZW50cy9fYm9va2luZy1mb3JtLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvYXBwL1N1YkFkbWluL3N1Yi1ib29raW5nL3N1Yi1ib29raW5nLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUVBO0VBQ0ksYUFBQTtFQUNBLFVBQUE7RUFDQSxpQkFBQTtBQ0RKOztBREdBO0VBQ0ksY0FBQTtFQUNKLGtCQUFBO0VBQ0Esb0JBQUE7RUFDQSxnQkFBQTtFQUNBLHFCQUFBO0FDQUE7O0FES0U7RUFDRSx1QkFBQTtFQUNBLGdCQUFBO0FDRko7O0FES0c7RUFHQyxnQkFBQTtFQUNBLE1BQUE7RUFDQSxhQUFBO0FDSko7O0FEUUk7RUFDSSxXQUFBO0VBQ0EseUJBQUE7QUNMUjs7QURRSSw2QkFBQTtBQUNBO0VBQ0ksb0NBQUEsRUFBQSxjQUFBO0VBQ0EsdUJBQUE7QUNMUjs7QURRSTtFQUNJLGFBQUE7RUFDQSxrQkFBQTtFQUNBLHNCQUFBO0FDTFI7O0FEUUksc0JBQUE7QUFDQTtFQUNJLG9DQUFBLEVBQUEsMEJBQUE7RUFDQSxZQUFBO0FDTFI7O0FEUUk7RUFDSSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtBQ0xSOztBRFFJO0VBQ0ksb0NBQUEsRUFBQSw0QkFBQTtFQUNBLGlCQUFBO0VBQ0EsWUFBQTtBQ0xSOztBRFFJO0VBRUksc0JBQUE7RUFDQSxZQUFBO0FDTlI7O0FEU0ksa0JBQUE7QUFDQTtFQUNJLHFCQUFBO0FDTlI7O0FEYUk7RUFDSSxtQkFBQTtFQUNBLFlBQUE7QUNWUjs7QURZTTtFQUNFLHVCQUFBO0VBQ0EsZ0JBQUE7QUNUUjs7QURZTztFQUNDLG1CQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0VBQ0EsTUFBQTtFQUNBLGFBQUE7QUNUUjs7QURlTTtFQUNFLG9DQUFBO0VBQ0EsdUJBQUE7RUFDQSxrQkFBQTtBQ1pSOztBRGdCSTtFQUNJLG9DQUFBO0FDYlI7O0FEZUk7RUFDSSxvQ0FBQTtBQ1pSOztBRGNJO0VBQ0ksWUFBQTtBQ1hSOztBRGFJO0VBQ0ksb0NBQUE7RUFDQSxZQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0FDVlI7O0FEWUk7RUFDSSxxQkFBQTtBQ1RSOztBRFlJO0VBQ0ksb0NBQUE7RUFDQSx1QkFBQTtBQ1RSOztBRGNBO0VBQ0ksa0JBQUE7QUNYSjs7QURhQTtFQUNJO0lBQ0ksZUFBQTtJQUNBLGFBQUE7RUNWTjtFRFlFO0lBQ0ksV0FBQTtFQ1ZOO0FBQ0Y7QURhQTtFQUNJLG9DQUFBO0VBQ0EsZ0NBQUE7QUNYSjs7QURlQTtFQUNJLHVCQUFBO0FDWko7O0FEY0E7RUFDUyxpQ0FBQTtFQUNKLDZCQUFBO0FDWEw7O0FBakpBO0VBQ0UsY0FBQTtBQW9KRjtBQWxKRTtFQUFlLGtCQUFBO0VBQW9CLGdCQUFBO0FBc0pyQztBQXJKRTtFQUFrQixtQkFBQTtFQUFvQixjQUFBO0VBQWdCLGlCQUFBO0FBMEp4RDtBQXpKRTtFQUFjLGFBQUE7RUFBZSxTQUFBO0VBQVcsZ0JBQUE7QUE4SjFDO0FBN0pFO0VBQUssa0JBQUE7RUFBbUIsa0JBQUE7RUFBbUIsZ0JBQUE7QUFrSzdDO0FBaEtFOzs7RUFFaUIsYUFBQTtFQUFlLFlBQUE7QUFvS2xDO0FBbEtFOztFQUVFLHlCQUFBO0VBQ0Esc0JBQUE7RUFDQSxvQkFBQTtFQUNBLG1CQUFBO0VBQ0EsbUJBQUE7QUFvS0o7QUFqS0U7RUFBaUIseURBQUE7QUFvS25CO0FBbktFO0VBQWlCLGNBQUE7RUFBZ0Isa0JBQUE7QUF1S25DO0FBdEtFO0VBQW1CLGNBQUE7RUFBZ0Isa0JBQUE7RUFBbUIsZ0JBQUE7QUEyS3hEO0FBektFOzs7RUFFdUIsYUFBQTtFQUFlLFdBQUE7RUFBWSx1QkFBQTtBQThLcEQ7QUE1S0U7RUFDRSxnREFBQTtBQThLSjtBQTVLSTtFQUFVLGVBQUE7RUFBZ0IseUJBQUE7RUFBMkIsc0JBQUE7QUFpTHpEO0FBaExJO0VBQU8sY0FBQTtFQUFnQixrQkFBQTtBQW9MM0I7QUFqTEU7RUFBc0IsZ0JBQUE7RUFBa0IseUJBQUE7RUFBMkIsc0JBQUE7QUFzTHJFO0FBckxFO0VBQ0UsV0FBQTtFQUNBLHlCQUFBO0VBQ0Esa0JBQUE7QUF1TEo7QUF0TEk7RUFBUyx1QkFBQTtFQUF1QixpQkFBQTtFQUFtQixtQkFBQTtBQTJMdkQ7QUExTEk7RUFBaUMsV0FBQTtFQUFhLGdCQUFBO0VBQWtCLG1CQUFBO0FBK0xwRTtBQTlMSTtFQUFLLG1CQUFBO0FBaU1UO0FBaE1JO0VBQWdCLDZCQUFBO0FBbU1wQjtBQWxNSTtFQUFRLGNBQUE7RUFBZ0IsY0FBQTtBQXNNNUI7QUFuTUU7RUFBaUIsMENBQUE7QUFzTW5CO0FBck1FO0VBQWtCLGlCQUFBO0FBd01wQjtBQXZNRTtFQUF5QixjQUFBO0VBQWdCLGlCQUFBO0FBMk0zQztBQXpNRTtFQUNFO0lBQWMsZ0JBQUE7RUE0TWhCO0VBM01FO0lBQW9CLDBCQUFBO0VBOE10QjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiXHJcblxyXG4uZm9ybS1hZnRlcjo6YWZ0ZXIge1xyXG4gICAgY29udGVudDogXCIgKlwiOyBcclxuICAgIGNvbG9yOiByZWQ7XHJcbiAgICBmb250LXdlaWdodDogYm9sZDtcclxufVxyXG4uZm9ybS1sYWJlbHtcclxuICAgIGNvbG9yOiAjM0MzQzNDO1xyXG5mb250LXNpemU6IDE1LjE3cHg7XHJcbmZvbnQtZmFtaWx5OiBQb3BwaW5zO1xyXG5mb250LXdlaWdodDogNTAwO1xyXG53b3JkLXdyYXA6IGJyZWFrLXdvcmRcclxufVxyXG4vLyBsa2FkbmNsa2FkbmtuZFxyXG5cclxuXHJcbiAgLnByaW1hcnl7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcclxuICAgIHBvc2l0aW9uOiBzdGlja3k7XHJcbiAgfVxyXG5cclxuICAgdGgge1xyXG4gICAgLy8gYmFja2dyb3VuZDogIzE0MzM3NDtcclxuICAgIC8vIGNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDA7XHJcbiAgICB0b3A6IDA7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gIH1cclxuXHJcblxyXG4gICAgLnRhYmxlIHtcclxuICAgICAgICB3aWR0aDogMTAwJTtcclxuICAgICAgICBib3JkZXItY29sbGFwc2U6IGNvbGxhcHNlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qIFRhYmxlIEhlYWRlciAoRGFyayBCbHVlKSAqL1xyXG4gICAgLnRhYmxlIHRoZWFkIHRyIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7IC8qIERhcmsgQmx1ZSAqL1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG5cclxuICAgIC50YWJsZSB0aCB7XHJcbiAgICAgICAgcGFkZGluZzogMTBweDtcclxuICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICAgICAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcclxuICAgIH1cclxuXHJcbiAgICAvKiBOb3JtYWwgVGFibGUgUm93cyAqL1xyXG4gICAgLnRhYmxlIHRib2R5IHRyIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7IC8qIFNsaWdodGx5IGxpZ2h0ZXIgYmx1ZSAqL1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIH1cclxuXHJcbiAgICAudGFibGUgdGJvZHkgdGQge1xyXG4gICAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgICB9XHJcblxyXG4gICAgLnRhYmxlIHRib2R5IC5oaWdobGlnaHQtcm93IHRkIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzU0RjlFICFpbXBvcnRhbnQ7IC8qIERpZmZlcmVudCBzaGFkZSBvZiBibHVlICovXHJcbiAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgfVxyXG5cclxuICAgIC50YWJsZSB0Ym9keSBpbnB1dC5mb3JtLWNvbnRyb2wge1xyXG4gICAgICAgIC8vIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDsgXHJcbiAgICAgICAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcclxuICAgICAgICBjb2xvcjogYmxhY2s7XHJcbiAgICB9XHJcblxyXG4gICAgLyogRGVsZXRlIEJ1dHRvbiAqL1xyXG4gICAgLnRleHQtZGFuZ2VyIHtcclxuICAgICAgICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcblxyXG5cclxuXHJcblxyXG5cclxuICAgIHRke1xyXG4gICAgICAgIGJhY2tncm91bmQ6ICM4RkEwQzQ7XHJcbiAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICB9XHJcbiAgICAgIC5wcmltYXJ5e1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6IGJyb3duO1xyXG4gICAgICAgIHBvc2l0aW9uOiBzdGlja3k7XHJcbiAgICAgIH1cclxuICAgIFxyXG4gICAgICAgdGgge1xyXG4gICAgICAgIGJhY2tncm91bmQ6ICMxNDMzNzQ7XHJcbiAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDA7XHJcbiAgICAgICAgdG9wOiAwO1xyXG4gICAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICAgIH1cclxuICAgIFxyXG4gICAgXHJcbiAgICAgICBcclxuICAgIFxyXG4gICAgICAudGFibGUgdGhlYWQgdHIge1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxuICAgICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIFxyXG4gICAgLnRhYmxlIHRib2R5IHRyOm50aC1jaGlsZChvZGQpIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcbiAgICAudGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKGV2ZW4pIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcbiAgICAudGFibGUgdGJvZHkgdGQge1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIH1cclxuICAgIC50YWJsZSBpbnB1dC5mb3JtLWNvbnRyb2wge1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcclxuICAgICAgICBib3JkZXI6IG5vbmU7XHJcbiAgICAgICAgY29sb3I6IGJsYWNrO1xyXG4gICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIH1cclxuICAgIC50ZXh0LWRhbmdlciB7XHJcbiAgICAgICAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICAuZG9uZSB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xyXG4gICAgXHJcbn1cclxuXHJcblxyXG4uZm9ybS1jb250cm9sLCAuYnRuIHtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxufVxyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAgIC5jb250YWluZXIge1xyXG4gICAgICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgICAgICBwYWRkaW5nOiAxNXB4O1xyXG4gICAgfVxyXG4gICAgLmJ0biB7XHJcbiAgICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICB9XHJcbn1cclxuXHJcbi5idG4tcHJpbWFyeSB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbiAgICBib3JkZXItY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxufVxyXG5cclxuXHJcbi5zZWxlY3QyLWNvbnRhaW5lciAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZXtcclxuICAgIGhlaWdodDozNHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuLnNlbGVjdDItY29udGFpbmVyLS1kZWZhdWx0IC5zZWxlY3QyLXNlbGVjdGlvbi0tc2luZ2xle1xyXG4gICAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjICFpbXBvcnRhbnQ7IFxyXG4gICAgIGJvcmRlci1yYWRpdXM6IDBweCAhaW1wb3J0YW50OyBcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcbiIsIkB1c2UgJy4uLy4uLy4uL3N0eWxlcy9jb21wb25lbnRzL2Jvb2tpbmctZm9ybSc7XG5cbi5ib29raW5nLXByZXZpZXcge1xuICBjb2xvcjogIzE3MmM0NDtcblxuICAubW9kYWwtdGl0bGUgeyBmb250LXNpemU6IDEuMzVyZW07IGZvbnQtd2VpZ2h0OiA3NTA7IH1cbiAgLm1vZGFsLWhlYWRlciBwIHsgbWFyZ2luOiAuMjVyZW0gMCAwOyBjb2xvcjogIzUwNjI3ODsgZm9udC1zaXplOiAuOXJlbTsgfVxuICAubW9kYWwtYm9keSB7IGRpc3BsYXk6IGdyaWQ7IGdhcDogMXJlbTsgcGFkZGluZzogMS4yNXJlbTsgfVxuICBoMyB7IG1hcmdpbjogMCAwIC41cmVtOyBmb250LXNpemU6IC45NXJlbTsgZm9udC13ZWlnaHQ6IDcwMDsgfVxuXG4gIC5wcmV2aWV3LXJvdXRlLFxuICAucHJldmlldy1jb250YWN0cyxcbiAgLnByZXZpZXctdG90YWwgeyBkaXNwbGF5OiBncmlkOyBnYXA6IC43NXJlbTsgfVxuXG4gIC5wcmV2aWV3LXJvdXRlLFxuICAucHJldmlldy10b3RhbCB7XG4gICAgYm9yZGVyOiAxcHggc29saWQgI2NmZGZkYztcbiAgICBib3JkZXItcmFkaXVzOiAuNzVyZW07XG4gICAgcGFkZGluZzogLjlyZW0gMXJlbTtcbiAgICBhbGlnbi1pdGVtczogY2VudGVyO1xuICAgIGJhY2tncm91bmQ6ICNlZWY3ZjU7XG4gIH1cblxuICAucHJldmlldy1yb3V0ZSB7IGdyaWQtdGVtcGxhdGUtY29sdW1uczogbWlubWF4KDAsIDFmcikgYXV0byBtaW5tYXgoMCwgMWZyKTsgfVxuICAucHJldmlldy1hcnJvdyB7IGNvbG9yOiAjMTM3MjY5OyBmb250LXNpemU6IDEuMjVyZW07IH1cbiAgLnByZXZpZXctY2FwdGlvbiB7IGNvbG9yOiAjNDQ1ZTY4OyBmb250LXNpemU6IC43OHJlbTsgZm9udC13ZWlnaHQ6IDY1MDsgfVxuXG4gIC5wcmV2aWV3LXJvdXRlID4gZGl2LFxuICAucHJldmlldy1jb250YWN0cyBzZWN0aW9uLFxuICAucHJldmlldy10b3RhbCA+IGRpdiB7IGRpc3BsYXk6IGdyaWQ7IGdhcDogLjJyZW07IG92ZXJmbG93LXdyYXA6IGFueXdoZXJlOyB9XG5cbiAgLnByZXZpZXctY29udGFjdHMge1xuICAgIGdyaWQtdGVtcGxhdGUtY29sdW1uczogcmVwZWF0KDIsIG1pbm1heCgwLCAxZnIpKTtcblxuICAgIHNlY3Rpb24geyBwYWRkaW5nOiAuOHJlbTsgYm9yZGVyOiAxcHggc29saWQgI2RjZTVlZTsgYm9yZGVyLXJhZGl1czogLjc1cmVtOyB9XG4gICAgc3BhbiB7IGNvbG9yOiAjNTA2Mjc4OyBmb250LXNpemU6IC44NnJlbTsgfVxuICB9XG5cbiAgLnByZXZpZXctdGFibGUtd3JhcCB7IG92ZXJmbG93LXg6IGF1dG87IGJvcmRlcjogMXB4IHNvbGlkICNkY2U1ZWU7IGJvcmRlci1yYWRpdXM6IC42NXJlbTsgfVxuICAucHJldmlldy10YWJsZSB7XG4gICAgd2lkdGg6IDEwMCU7XG4gICAgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTtcbiAgICBmb250LXNpemU6IC44OHJlbTtcbiAgICB0aCwgdGQgeyBwYWRkaW5nOiAuNjVyZW0gLjdyZW07IHRleHQtYWxpZ246IHJpZ2h0OyB3aGl0ZS1zcGFjZTogbm93cmFwOyB9XG4gICAgdGg6Zmlyc3QtY2hpbGQsIHRkOmZpcnN0LWNoaWxkIHsgd2lkdGg6IDEwMCU7IHRleHQtYWxpZ246IGxlZnQ7IHdoaXRlLXNwYWNlOiBub3JtYWw7IH1cbiAgICB0aCB7IGJhY2tncm91bmQ6ICNmMmY2ZmE7IH1cbiAgICB0Ym9keSB0ciArIHRyIHsgYm9yZGVyLXRvcDogMXB4IHNvbGlkICNkY2U1ZWU7IH1cbiAgICBzbWFsbCB7IGRpc3BsYXk6IGJsb2NrOyBjb2xvcjogIzUwNjI3ODsgfVxuICB9XG5cbiAgLnByZXZpZXctdG90YWwgeyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IG1pbm1heCgwLCAxZnIpIGF1dG87IH1cbiAgLnByZXZpZXctYW1vdW50IHsgdGV4dC1hbGlnbjogcmlnaHQ7IH1cbiAgLnByZXZpZXctYW1vdW50IHN0cm9uZyB7IGNvbG9yOiAjMGQ1YzU1OyBmb250LXNpemU6IDEuNHJlbTsgfVxuXG4gIEBtZWRpYSAobWF4LXdpZHRoOiA0MjBweCkge1xuICAgIC5tb2RhbC1ib2R5IHsgcGFkZGluZzogLjc1cmVtOyB9XG4gICAgLnByZXZpZXctY29udGFjdHMgeyBncmlkLXRlbXBsYXRlLWNvbHVtbnM6IDFmcjsgfVxuICB9XG59Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 78779:
/*!*******************************************!*\
  !*** ./src/app/service/branch-options.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   branchesForCity: () => (/* binding */ branchesForCity),
/* harmony export */   citiesForBranches: () => (/* binding */ citiesForBranches),
/* harmony export */   cityForBranch: () => (/* binding */ cityForBranch),
/* harmony export */   cityKey: () => (/* binding */ cityKey),
/* harmony export */   mainBranchForCity: () => (/* binding */ mainBranchForCity)
/* harmony export */ });
const cityKey = value => String(value || '').trim().toLocaleLowerCase();
function citiesForBranches(branches) {
  const choices = new Map();
  for (const branch of branches || []) {
    const city = String(branch?.city || '').trim();
    if (city && !choices.has(cityKey(city))) choices.set(cityKey(city), city);
  }
  return [...choices.values()].sort((a, b) => a.localeCompare(b));
}
function branchesForCity(branches, city) {
  const key = cityKey(city);
  return key ? (branches || []).filter(branch => cityKey(branch.city) === key) : [];
}
function cityForBranch(branches, id) {
  const branch = (branches || []).find(b => String(b._id) === String(id));
  return branch ? citiesForBranches(branches).find(city => cityKey(city) === cityKey(branch.city)) || '' : '';
}
function mainBranchForCity(branches, city) {
  const main = branchesForCity(branches, city).filter(branch => branch.branchType === 'main');
  return main.length === 1 ? main[0] : undefined;
}

/***/ }),

/***/ 36805:
/*!***********************************************!*\
  !*** ./src/app/shared/route-cities.module.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DistinctRouteCityDirective: () => (/* binding */ DistinctRouteCityDirective),
/* harmony export */   OtherRouteCitiesPipe: () => (/* binding */ OtherRouteCitiesPipe),
/* harmony export */   RouteCitiesModule: () => (/* binding */ RouteCitiesModule)
/* harmony export */ });
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! rxjs */ 63617);
/* harmony import */ var _service_branch_options__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../service/branch-options */ 78779);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);





function excludedCities(value) {
  const values = Array.isArray(value) ? value : [value];
  return new Set(values.map(_service_branch_options__WEBPACK_IMPORTED_MODULE_0__.cityKey).filter(city => !!city && city !== 'all'));
}
class OtherRouteCitiesPipe {
  transform(cities, origin) {
    const excluded = excludedCities(origin);
    return (cities || []).filter(city => !excluded.has((0,_service_branch_options__WEBPACK_IMPORTED_MODULE_0__.cityKey)(city.cityName)));
  }
  static {
    this.ɵfac = function OtherRouteCitiesPipe_Factory(t) {
      return new (t || OtherRouteCitiesPipe)();
    };
  }
  static {
    this.ɵpipe = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefinePipe"]({
      name: "otherRouteCities",
      type: OtherRouteCitiesPipe,
      pure: true,
      standalone: true
    });
  }
}
class DistinctRouteCityDirective {
  constructor(element, control, form) {
    this.element = element;
    this.control = control;
    this.form = form;
    this.routeOrigin = null;
    this.routeCitySelection = null;
  }
  ngAfterViewInit() {
    const selection = this.routeCitySelection || this.control?.control;
    const origin = this.routeOrigin;
    if (!origin || !selection) return;
    const clearConflict = () => {
      const excluded = excludedCities(origin.value);
      const isExcluded = value => excluded.has((0,_service_branch_options__WEBPACK_IMPORTED_MODULE_0__.cityKey)(value));
      if (selection instanceof _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormArray) {
        for (let index = selection.length - 1; index >= 0; index--) {
          if (isExcluded(selection.at(index).value)) selection.removeAt(index);
        }
      } else if (Array.isArray(selection.value)) {
        const remaining = selection.value.filter(value => !isExcluded(value));
        if (remaining.length !== selection.value.length) selection.setValue(remaining);
      } else if (isExcluded(selection.value)) {
        const placeholder = this.element.nativeElement.options[0]?.value;
        this.form?.control?.get('dropBranch')?.setValue('');
        selection.setValue(placeholder === 'all' ? 'all' : '');
        queueMicrotask(() => this.element.nativeElement.dispatchEvent(new Event('change', {
          bubbles: true
        })));
      }
    };
    this.subscription = (0,rxjs__WEBPACK_IMPORTED_MODULE_3__.merge)(origin.valueChanges, selection.valueChanges).subscribe(clearConflict);
    queueMicrotask(clearConflict);
  }
  ngOnDestroy() {
    this.subscription?.unsubscribe();
  }
  static {
    this.ɵfac = function DistinctRouteCityDirective_Factory(t) {
      return new (t || DistinctRouteCityDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_1__.ElementRef), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_2__.NgControl, 10), _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_2__.ControlContainer, 8));
    };
  }
  static {
    this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineDirective"]({
      type: DistinctRouteCityDirective,
      selectors: [["select", "routeOrigin", ""]],
      inputs: {
        routeOrigin: "routeOrigin",
        routeCitySelection: "routeCitySelection"
      },
      standalone: true
    });
  }
}
class RouteCitiesModule {
  static {
    this.ɵfac = function RouteCitiesModule_Factory(t) {
      return new (t || RouteCitiesModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineNgModule"]({
      type: RouteCitiesModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjector"]({});
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵsetNgModuleScope"](RouteCitiesModule, {
    imports: [OtherRouteCitiesPipe, DistinctRouteCityDirective],
    exports: [OtherRouteCitiesPipe, DistinctRouteCityDirective]
  });
})();

/***/ })

}]);
//# sourceMappingURL=src_app_SubAdmin_sub-booking_sub-booking_component_ts.js.map