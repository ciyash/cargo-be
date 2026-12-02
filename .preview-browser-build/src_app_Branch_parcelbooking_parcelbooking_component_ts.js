"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_Branch_parcelbooking_parcelbooking_component_ts"],{

/***/ 35261:
/*!*****************************************************************!*\
  !*** ./src/app/Branch/parcelbooking/parcelbooking.component.ts ***!
  \*****************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ParcelbookingComponent: () => (/* binding */ ParcelbookingComponent)
/* harmony export */ });
/* harmony import */ var src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../shared/route-cities.module */ 36805);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../USER/header/header.component */ 36986);
/* harmony import */ var _shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../shared/billing/billing.component */ 96532);
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _Widgets_search_grn_number_search_grn_number_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../Widgets/search-grn-number/search-grn-number.component */ 12655);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var src_app_service_token_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/service/token.service */ 37074);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! ngx-toastr */ 54285);
/* harmony import */ var src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/service/admin.service */ 95832);

















const _c0 = ["selectElem"];
const _c1 = ["pickupbranch"];
const _c2 = ["selectElem2"];
const _c3 = ["droupbranch"];
const _c4 = ["Company"];
function ParcelbookingComponent_small_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "small", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Loading dispatch & package types...");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function ParcelbookingComponent_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "p", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r1.dispatchError);
  }
}
function ParcelbookingComponent_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "p", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx_r2.packageError);
  }
}
function ParcelbookingComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Successfully created booking! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](2, "button", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function ParcelbookingComponent_option_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row2_r19 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", row2_r19.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row2_r19.cityName);
  }
}
function ParcelbookingComponent_option_41_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row4_r20 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", row4_r20.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", row4_r20.name, " ");
  }
}
function ParcelbookingComponent_option_49_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r21 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", row_r21.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r21.cityName);
  }
}
function ParcelbookingComponent_option_58_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row1_r22 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", row1_r22.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", row1_r22.name, " ");
  }
}
function ParcelbookingComponent_option_66_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dp_r23 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", dp_r23.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](dp_r23.name);
  }
}
function ParcelbookingComponent_div_85_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r25 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", row_r25.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r25.name);
  }
}
function ParcelbookingComponent_div_85_Template(rf, ctx) {
  if (rf & 1) {
    const _r27 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 111)(1, "label", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "Credit party");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "select", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("change", function ParcelbookingComponent_div_85_Template_select_change_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r27);
      const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r26.onCompanySelect($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "option", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "Select credit party");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](6, ParcelbookingComponent_div_85_option_6_Template, 2, 2, "option", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r15.companyList);
  }
}
function ParcelbookingComponent_tr_110_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const pack_r33 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", pack_r33.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](pack_r33.name);
  }
}
function ParcelbookingComponent_tr_110_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r35 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "button", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function ParcelbookingComponent_tr_110_button_17_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r35);
      const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r34.addOrderItem());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Add + ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function ParcelbookingComponent_tr_110_a_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r38 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "a", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function ParcelbookingComponent_tr_110_a_18_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r38);
      const i_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]().index;
      const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r36.removeBarcodeData(i_r29));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](1, "i", 124);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function ParcelbookingComponent_tr_110_Template(rf, ctx) {
  if (rf & 1) {
    const _r40 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "tr", 113)(1, "td")(2, "input", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("input", function ParcelbookingComponent_tr_110_Template_input_input_2_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r40);
      const i_r29 = restoredCtx.index;
      const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r39.calculateTotal(i_r29));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "td")(4, "select", 115)(5, "option", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6, "Select Package Type");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](7, ParcelbookingComponent_tr_110_option_7_Template, 2, 2, "option", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](9, "input", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](11, "input", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "td")(13, "input", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("input", function ParcelbookingComponent_tr_110_Template_input_input_13_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r40);
      const i_r29 = restoredCtx.index;
      const ctx_r41 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r41.calculateTotal(i_r29));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](15, "input", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](17, ParcelbookingComponent_tr_110_button_17_Template, 2, 0, "button", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, ParcelbookingComponent_tr_110_a_18_Template, 2, 0, "a", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const i_r29 = ctx.index;
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroupName", i_r29);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r16.packdata)("ngForTrackBy", ctx_r16.optionName);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", i_r29 === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", i_r29 > 0);
  }
}
function ParcelbookingComponent_ul_156_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r45 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "li", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function ParcelbookingComponent_ul_156_li_1_Template_li_click_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r45);
      const user_r43 = restoredCtx.$implicit;
      const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r44.selectUser(user_r43));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const user_r43 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", user_r43.name, " ");
  }
}
function ParcelbookingComponent_ul_156_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "ul", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, ParcelbookingComponent_ul_156_li_1_Template, 2, 1, "li", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r17.userList);
  }
}
function ParcelbookingComponent_div_265_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 17)(1, "div", 18)(2, "label", 128)(3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Quantity:");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "div", 18)(8, "label", 129)(9, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10, "Package Type:");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "div", 18)(14, "label", 130)(15, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](16, "Unit Price:");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const package_r46 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](package_r46.quantity);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](package_r46.packageType);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](package_r46.unitPrice);
  }
}
class ParcelbookingComponent {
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
  constructor(fb, api, token, toastr, router, admin, zone) {
    this.fb = fb;
    this.api = api;
    this.token = token;
    this.toastr = toastr;
    this.router = router;
    this.admin = admin;
    this.zone = zone;
    this.optionName = (_, option) => option.name;
    this.packageLoading = false;
    this.dispatchLoading = false;
    this.packageError = '';
    this.dispatchError = '';
    this.showTable = false;
    this.citydata = [];
    this.branchdata = [];
    this.bdata = [];
    this.bookingSuccess = false;
    this.packdata = [];
    this.pdata = [];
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
    this.pickupCitiesLoaded = false;
    this.pickupBranchesLoaded = false;
    this.pickupProfileLoaded = false;
    this.pickupDefaultApplied = false;
    this.form = this.fb.group({
      fromCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      toCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      pickUpBranch: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      dropBranch: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      dispatchType: [''],
      bookingType: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      senderName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      senderMobile: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      senderAddress: [''],
      senderGST: [''],
      receiverName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      receiverMobile: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      receiverAddress: [''],
      receiverGst: [''],
      serviceCharges: [0],
      parcelGstAmount: [0, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.min(0)],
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
      toCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required]
    });
  }
  ngOnInit() {
    this.form.get('fromCity')?.valueChanges.subscribe(city => this.onFromcitySelect({
      target: {
        value: city
      }
    }));
    this.getAllCompany();
    // const id = this.activate.snapshot.paramMap.get('id');
    this.api.GetCities().subscribe(res => {
      this.citydata = res;
      this.pickupCitiesLoaded = true;
      this.applyLoginPickup();
    });
    //get branches
    this.api.GetBranch().subscribe(res => {
      this.branchdata = res;
      this.pickupBranchesLoaded = true;
      this.onFromcitySelect({
        target: {
          value: this.form.value.fromCity
        }
      });
      this.applyLoginPickup();
    });
    //get Packages
    this.loadBookingOptions();
    this.getProfileData();
    this.addOrderItem();
    this.form.get('bookingType')?.valueChanges.subscribe(value => {
      if (value !== 'credit') {
        this.form.patchValue({
          agent: ''
        });
      }
      this.calculateGrandTotal();
    });
  }
  ngAfterViewInit() {
    setTimeout(() => {
      $(this.selectElem.nativeElement).select2();
      $(this.selectElem.nativeElement).on('select2:select', event => this.zone.run(() => {
        const selectedCity = event.params.data.id;
        this.form.patchValue({
          fromCity: selectedCity
        });
      }));
      // Initialize Select2 for Pickup Branch
      $(this.pickupbranch.nativeElement).select2();
      $(this.pickupbranch.nativeElement).on('select2:select', event => this.zone.run(() => {
        const selectedBranch = event.params.data.id;
        this.form.patchValue({
          pickUpBranch: selectedBranch
        });
        this.onPickupBranchSelect({
          target: {
            value: selectedBranch
          }
        });
      }));
      // Initialize Select2 for To City
      $(this.selectElem2.nativeElement).select2();
      $(this.selectElem2.nativeElement).on('select2:select', event => this.zone.run(() => {
        const selectedToCity = event.params.data.id;
        this.form.patchValue({
          toCity: selectedToCity
        });
        this.onTocitySelect({
          target: {
            value: selectedToCity
          }
        });
      }));
      // Initialize Select2 for Drop Branch
      $(this.droupbranch.nativeElement).select2();
      $(this.droupbranch.nativeElement).on('select2:select', event => this.zone.run(() => {
        const selectedDropBranch = event.params.data.id;
        this.form.patchValue({
          dropBranch: selectedDropBranch
        });
        this.onDropBranchSelect({
          target: {
            value: selectedDropBranch
          }
        });
      }));
    }, 0);
  }
  getProfileData() {
    this.api.GetProfileData().subscribe(res => {
      if (res.role === 'admin') {
        this.token.saveUser({
          ...this.token.getUser(),
          role: res.role,
          permissions: res.permissions
        });
        void this.router.navigate(['/sub-booking'], {
          replaceUrl: true
        });
        return;
      }
      this.pfdata = res.branchId;
      this.loginPickupProfile = res;
      this.pickupProfileLoaded = true;
      this.applyLoginPickup();
    });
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
  syncPickupSelectors() {
    setTimeout(() => {
      if (this.selectElem?.nativeElement) $(this.selectElem.nativeElement).val(this.form.value.fromCity || '').trigger('change.select2');
      if (this.pickupbranch?.nativeElement) $(this.pickupbranch.nativeElement).val(this.form.value.pickUpBranch || '').trigger('change.select2');
    }, 0);
  }
  applyLoginPickup() {
    if (this.pickupDefaultApplied || !this.pickupCitiesLoaded || !this.pickupBranchesLoaded || !this.pickupProfileLoaded) return;
    this.pickupDefaultApplied = true;
    // A city selected while requests were loading takes precedence over the default.
    if (this.form.value.fromCity) return;
    const profile = this.loginPickupProfile,
      reference = profile?.branchId;
    let assigned = this.branchdata.find(branch => String(branch._id) === String(reference?._id || reference) || branch.branchUniqueId === (reference?.branchUniqueId || reference));
    const profileCity = String(profile?.branchCity || profile?.city || '').trim().toLowerCase();
    if (!assigned) {
      const candidates = this.branchdata.filter(branch => !profileCity || String(branch.city).trim().toLowerCase() === profileCity);
      assigned = [...candidates].sort((a, b) => Number(b.branchType === 'main') - Number(a.branchType === 'main') || String(a._id).localeCompare(String(b._id)))[0];
    }
    const name = String(assigned?.city || profileCity).trim().toLowerCase();
    const city = this.citydata.find(row => String(row.cityName).trim().toLowerCase() === name);
    if (!city) return;
    this.form.patchValue({
      fromCity: city.cityName
    });
    if (assigned && this.pdata.some(branch => branch.branchUniqueId === assigned.branchUniqueId)) this.form.patchValue({
      pickUpBranch: assigned.branchUniqueId
    });
    this.syncPickupSelectors();
  }
  onFromcitySelect(event) {
    const city = String(event?.target?.value || '');
    if (this.form.get('fromCity')?.value !== city) {
      this.form.patchValue({
        fromCity: city
      });
      return;
    }
    this.pdata = this.branchdata.filter(branch => String(branch.city).trim().toLowerCase() === city.trim().toLowerCase());
    if (!this.pdata.some(branch => branch.branchUniqueId === this.form.value.pickUpBranch)) this.form.patchValue({
      pickUpBranch: ''
    });
    this.syncPickupSelectors();
    this.fetchServiceCharges();
  }
  onPickupBranchSelect(event) {
    const branch = this.pdata.find(row => row.branchUniqueId === event?.target?.value);
    this.form.patchValue({
      pickUpBranch: branch?.branchUniqueId || ''
    });
  }
  onDropBranchSelect(event) {
    const branch = (this.tbcdata || []).find(row => row.branchUniqueId === event?.target?.value);
    this.form.patchValue({
      dropBranch: branch?.branchUniqueId || ''
    });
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
      quantity: [1, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      packageType: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      unitPrice: [0, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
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
  roundMoney(value) {
    return Math.round((Number(value || 0) + Number.EPSILON) * 100) / 100;
  }
  calculateTotal(index) {
    const packageArray = this.form.get('packages');
    const packageForm = packageArray.at(index);
    const quantity = packageForm.get('quantity')?.value || 0;
    const unitPrice = this.roundMoney(packageForm.get('unitPrice')?.value);
    const totalPrice = this.roundMoney(Number(quantity) * Number(unitPrice));
    packageForm.get('totalPrice')?.setValue(totalPrice);
    this.calculateGrandTotal();
  }
  calculateGrandTotal() {
    const packageArray = this.form.get('packages');
    // Calculate total price from all packages
    let totalValue = 0;
    packageArray.controls.forEach(pkg => {
      totalValue += Number(pkg.get('totalPrice')?.value || 0);
    });
    // Get charges from form inputs
    const serviceCharges = this.roundMoney(this.form.get('serviceCharges')?.value);
    const hamaliCharges = this.roundMoney(this.form.get('hamaliCharges')?.value);
    const doorDeliveryCharges = this.roundMoney(this.form.get('doorDeliveryCharges')?.value);
    const doorPickupCharges = this.roundMoney(this.form.get('doorPickupCharges')?.value);
    // Calculate Grand Total
    const gst = this.roundMoney(this.form.get('parcelGstAmount')?.value);
    const grandTotal = this.form.value.bookingType === 'FOC' ? 0 : Math.round((totalValue + serviceCharges + hamaliCharges + doorDeliveryCharges + doorPickupCharges + gst) * 100) / 100;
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
      const pickupBranchName = this.pdata.find(b => b.branchUniqueId === pickupBranchId)?.name || "N/A";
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
        receiverGst: this.form.value.receiverGst || "",
        packages: orderDataToSend,
        serviceCharges: this.form.value.serviceCharges,
        parcelGstAmount: this.form.value.parcelGstAmount,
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
    this.add();
  }
  add() {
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
      const pickupBranchName = this.pdata.find(b => b.branchUniqueId === pickupBranchId)?.name || "N/A";
      const dropBranchName = this.tbcdata.find(b => b.branchUniqueId === dropBranchId)?.name || "N/A";
      const val = {
        fromCity: this.form.value.fromCity,
        toCity: this.form.value.toCity,
        pickUpBranchName: pickupBranchName,
        dropBranchName: dropBranchName,
        pickUpBranch: this.form.value.pickUpBranch || "N/A",
        dropBranch: this.form.value.dropBranch,
        dispatchType: this.form.value.dispatchType,
        bookingType: this.form.value.bookingType,
        senderName: this.form.value.senderName,
        senderMobile: this.form.value.senderMobile,
        senderAddress: this.form.value.senderAddress,
        senderGst: this.form.value.senderGST || "",
        receiverName: this.form.value.receiverName,
        receiverMobile: this.form.value.receiverMobile,
        receiverAddress: this.form.value.receiverAddress,
        receiverGst: this.form.value.receiverGst || "",
        packages: orderDataToSend,
        serviceCharges: this.form.value.serviceCharges,
        parcelGstAmount: this.form.value.parcelGstAmount,
        hamaliCharges: this.form.value.hamaliCharges,
        doorDeliveryCharges: this.form.value.doorDeliveryCharges,
        doorPickupCharges: this.form.value.doorPickupCharges,
        valueOfGoods: this.form.value.valueOfGoods,
        grandTotal: this.form.value.grandTotal,
        agent: this.form.value.agent
      };
      this.modelData = val;
      this.api.createBooking(val).subscribe(response => {
        if (response?.data?.grnNo) {
          this.gdata = response.data;
          this.toastr.success("Parcel Booked Successfully", "Success");
          this.billing?.load();
          // this.router.navigateByUrl(`/printgrn/${this.gdata.grnNo}`);
          this.router.navigateByUrl(`/printgrn/${this.gdata.grnNo}`).then(() => {
            window.location.reload();
          });
        } else {
          console.error("❌ Error: grnNo not found in response.");
          this.toastr.warning("Booking successful, but grnNo is missing.", "Warning");
        }
      }, error => {
        console.error("❌ Error saving order:", error);
        this.toastr.error(error.error?.message || "Failed to book the parcel. Please try again.", error.status === 402 ? "Upgrade required" : "Error");
      });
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
        receiverGst: this.form.value.senderGST
      });
    } else {
      this.form.patchValue({
        receiverName: '',
        receiverMobile: '',
        receiverAddress: '',
        receiverGst: ''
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
    this.ɵfac = function ParcelbookingComponent_Factory(t) {
      return new (t || ParcelbookingComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_5__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_service_token_service__WEBPACK_IMPORTED_MODULE_6__.TokenService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_10__.ToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_11__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_7__.AdminService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.NgZone));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
      type: ParcelbookingComponent,
      selectors: [["app-parcelbooking"]],
      viewQuery: function ParcelbookingComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_2__.BillingComponent, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c1, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c2, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c3, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c4, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.billing = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.selectElem = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.pickupbranch = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.selectElem2 = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.droupbranch = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.Company = _t.first);
        }
      },
      hostBindings: function ParcelbookingComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("focus", function ParcelbookingComponent_focus_HostBindingHandler() {
            return ctx.loadBookingOptions();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresolveWindow"]);
        }
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵStandaloneFeature"]],
      decls: 273,
      vars: 35,
      consts: [[3, "pickupWalletBranch"], [1, "container", "mb-2"], [1, "d-flex", "align-items-center", "justify-content-end", "gap-2"], ["class", "text-muted", 4, "ngIf"], ["type", "button", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "disabled", "click"], ["class", "text-danger small mb-1", "role", "alert", 4, "ngIf"], [1, "container"], [3, "embedded"], [1, "text-center", 2, "color", "#3C3C3C", "font-size", "20px", "font-family", "Poppins", "font-weight", "500", "text-decoration", "underline", "word-wrap", "break-word"], [1, "container", "d-flex", "justify-content-end", "mt-2"], ["routerLink", "/courier-booking", 1, "btn", "btn-outline-primary"], [1, "container", "mt-4"], [1, "card", "p-4", "classic-booking-card"], ["id", "parcel-booking-form", 1, "classic-booking-form", 3, "formGroup"], [1, "cn-form-section", 2, "border-top", "0", "margin-top", "0", "padding-top", "0"], [1, "section-number"], ["class", "alert alert-success alert-dismissible fade show", "role", "alert", 4, "ngIf"], [1, "row"], [1, "col-md-4"], [1, "form-label", "form-after"], ["formControlName", "fromCity", 1, "form-select", "form-select-sm"], ["selectElem", ""], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "pickUpBranch", 1, "form-select", "form-select-sm"], ["pickupbranch", ""], ["formControlName", "toCity", 1, "form-select", "form-select-sm", 3, "routeOrigin"], ["selectElem2", ""], ["formControlName", "dropBranch", 1, "form-select", "form-select-sm"], ["droupbranch", ""], ["value", "", "selected", ""], [1, "form-label"], ["formControlName", "dispatchType", 1, "form-select", "form-select-sm"], ["dispatchtype", ""], [3, "value", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["formControlName", "bookingType", 1, "form-select", "form-select-sm"], ["bookingtype", ""], ["value", "paid"], ["value", "toPay"], ["value", "credit"], ["value", "CLR"], ["value", "FOC"], ["class", "mt-2", 4, "ngIf"], [1, "cn-form-section"], ["formArrayName", "packages"], [1, "table-responsive"], [1, "table", "table-striped"], [1, "form-after"], [3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "booking-charges"], [1, "charge-field"], ["for", "booking-tax"], ["id", "booking-tax", "type", "number", "min", "0", "step", "0.01", "formControlName", "parcelGstAmount", 1, "form-control", 3, "input"], ["for", "booking-service"], ["id", "booking-service", "type", "number", "formControlName", "serviceCharges", 1, "form-control", 3, "value", "input"], ["for", "booking-hamali"], ["id", "booking-hamali", "type", "number", "formControlName", "hamaliCharges", 1, "form-control", 3, "input"], ["for", "booking-delivery"], ["id", "booking-delivery", "type", "number", "formControlName", "doorDeliveryCharges", 1, "form-control", 3, "input"], ["for", "booking-pickup"], ["id", "booking-pickup", "type", "number", "formControlName", "doorPickupCharges", 1, "form-control", 3, "input"], ["for", "booking-value"], ["id", "booking-value", "type", "number", "formControlName", "valueOfGoods", 1, "form-control"], [1, "charge-field", "charge-total"], ["for", "booking-total"], ["id", "booking-total", "type", "number", "formControlName", "grandTotal", "readonly", "", 1, "form-control"], [1, "container", "mt-0"], [1, "col-lg-12"], [1, "row", "mt-3"], [1, "col-md-3"], ["type", "text", "formControlName", "senderName", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange", "input", "blur"], ["class", "dropdown-menu show", 4, "ngIf"], ["formControlName", "senderMobile", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "senderAddress", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "senderGST", 1, "form-control", "form-select-sm"], [1, "form-check", "mt-0"], ["type", "checkbox", "id", "sameAsSender", 1, "form-check-input", 3, "change"], ["for", "sameAsSender", 1, "form-check-label"], [1, "row", "mt-0"], ["type", "text", "formControlName", "receiverName", 1, "form-control", "form-select-sm"], ["formControlName", "receiverMobile", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "receiverAddress", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "receiverGst", 1, "form-control", "form-select-sm"], [1, "col-md-10"], [1, "col-md-5", "pt-1"], [1, "d-grid", "gap-2", "col-12", "mx-auto", "mt-4"], ["id", "exampleModal", "tabindex", "-1", "aria-labelledby", "exampleModalLabel", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-dialog", "modal-xl"], [1, "modal-content"], [1, "modal-header"], ["id", "exampleModalLabel", 1, "modal-title"], ["type", "button", "data-bs-dismiss", "modal", "aria-label", "Close", 1, "btn-close"], [1, "modal-body"], [1, "container", "text-center"], [1, "col-md-6"], ["for", "fromCity"], ["for", "toCity"], ["for", "pickUpBranch"], ["for", "dropBranch"], ["for", "bookingType"], ["for", "senderName"], ["for", "senderMobile"], ["class", "row", 4, "ngFor", "ngForOf"], [1, "modal-footer"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn", "btn-secondary"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], [1, "text-muted"], ["role", "alert", 1, "text-danger", "small", "mb-1"], ["role", "alert", 1, "alert", "alert-success", "alert-dismissible", "fade", "show"], ["type", "button", "data-bs-dismiss", "alert", "aria-label", "Close", 1, "btn-close"], [3, "value"], [1, "mt-2"], ["formControlName", "agent", 1, "form-select", "form-select-sm", 3, "change"], [3, "formGroupName"], ["type", "number", "formControlName", "quantity", 1, "form-control", "form-select-sm", 3, "input"], ["formControlName", "packageType", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "contains", 1, "form-control", "form-select-sm"], ["type", "number", "formControlName", "weight", 1, "form-control", "form-select-sm"], ["type", "number", "formControlName", "unitPrice", 1, "form-control", "form-select-sm", 3, "input"], ["type", "number", "formControlName", "totalPrice", "readonly", "", 1, "form-control", "form-select-sm"], ["type", "button", "class", "btn btn-success btn-sm", 3, "click", 4, "ngIf"], ["class", "text-white", "style", "cursor: pointer;", 3, "click", 4, "ngIf"], ["type", "button", 1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "text-white", 2, "cursor", "pointer", 3, "click"], [1, "fa", "fa-trash"], [1, "dropdown-menu", "show"], ["class", "dropdown-item", 3, "click", 4, "ngFor", "ngForOf"], [1, "dropdown-item", 3, "click"], ["for", "quantity"], ["for", "packageType"], ["for", "unitPrice"]],
      template: function ParcelbookingComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "app-header", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](3, ParcelbookingComponent_small_3_Template, 2, 0, "small", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](4, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function ParcelbookingComponent_Template_button_click_4_listener() {
            return ctx.loadBookingOptions();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](5, "Refresh lists");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](6, ParcelbookingComponent_p_6_Template, 2, 1, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](7, ParcelbookingComponent_p_7_Template, 2, 1, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](9, "app-billing");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](11, "app-search-grn-number", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "h4", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, "Parcel Booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "div", 9)(15, "a", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](16, "Book with Delhivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "div", 11)(18, "div", 12)(19, "form", 13)(20, "div", 14)(21, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](22, "01");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](23, "Shipment route & booking details");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](24, ParcelbookingComponent_div_24_Template, 3, 0, "div", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](25, "div", 17)(26, "div", 18)(27, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](28, "From City");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](29, "select", 20, 21)(31, "option", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](32, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](33, ParcelbookingComponent_option_33_Template, 2, 2, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "div", 18)(35, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](36, "Pickup Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](37, "select", 24, 25)(39, "option", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](40, "Select Pickup Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](41, ParcelbookingComponent_option_41_Template, 2, 2, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](42, "div", 18)(43, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](44, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](45, "select", 26, 27)(47, "option", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](48, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](49, ParcelbookingComponent_option_49_Template, 2, 2, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](50, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](51, "div", 18)(52, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](53, "Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](54, "select", 28, 29)(56, "option", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](57, "Select Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](58, ParcelbookingComponent_option_58_Template, 2, 2, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](59, "div", 18)(60, "label", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](61, "Dispatch Type ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](62, "select", 32, 33)(64, "option", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](65, "Select Dispatch Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](66, ParcelbookingComponent_option_66_Template, 2, 2, "option", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](67, "div", 18)(68, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](69, "Booking Type ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](70, "select", 35, 36)(72, "option", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](73, "Select Booking Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](74, "option", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](75, "Paid");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](76, "option", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](77, "To Pay");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](78, "option", 39);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](79, "Credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](80, "option", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](81, "CLR");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](82, "option", 41);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](83, "Free of Cost");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](84, "div", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](85, ParcelbookingComponent_div_85_Template, 7, 1, "div", 42);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](86, "div", 43)(87, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](88, "02");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](89, "Package details");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](90, "div", 44)(91, "div", 45)(92, "table", 46)(93, "thead")(94, "tr")(95, "th", 47);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](96, "Qty");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](97, "th", 47);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](98, "Package");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](99, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](100, "Contains");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](101, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](102, "Weight");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](103, "th", 47);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](104, "Unit Price");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](105, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](106, "Total Price");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](107, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](108, "Action");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](109, "tbody");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](110, ParcelbookingComponent_tr_110_Template, 19, 5, "tr", 48);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](111, "div", 43)(112, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](113, "03");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](114, "Charges & payment summary");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](115, "div", 49)(116, "div", 50)(117, "label", 51);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](118, "GST amount");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](119, "input", 52);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("input", function ParcelbookingComponent_Template_input_input_119_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](120, "div", 50)(121, "label", 53);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](122, "Service charges");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](123, "input", 54);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("input", function ParcelbookingComponent_Template_input_input_123_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](124, "div", 50)(125, "label", 55);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](126, "Hamali charges");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](127, "input", 56);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("input", function ParcelbookingComponent_Template_input_input_127_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](128, "div", 50)(129, "label", 57);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](130, "Door delivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](131, "input", 58);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("input", function ParcelbookingComponent_Template_input_input_131_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](132, "div", 50)(133, "label", 59);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](134, "Door pickup");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](135, "input", 60);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("input", function ParcelbookingComponent_Template_input_input_135_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](136, "div", 50)(137, "label", 61);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](138, "Value of goods");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](139, "input", 62);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](140, "div", 63)(141, "label", 64);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](142, "Grand total");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](143, "input", 65);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](144, "div", 43)(145, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](146, "04");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](147, "Sender & receiver details");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](148, "div", 66)(149, "div", 17)(150, "div", 67)(151, "div", 68)(152, "div", 69)(153, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](154, "Sender Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](155, "input", 70);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("ngModelChange", function ParcelbookingComponent_Template_input_ngModelChange_155_listener($event) {
            return ctx.searchTerm = $event;
          })("input", function ParcelbookingComponent_Template_input_input_155_listener() {
            return ctx.searchUser();
          })("blur", function ParcelbookingComponent_Template_input_blur_155_listener() {
            return ctx.hideDropdown();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](156, ParcelbookingComponent_ul_156_Template, 2, 1, "ul", 71);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](157, "div", 69)(158, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](159, "Sender Mobile Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](160, "input", 72);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](161, "div", 69)(162, "label", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](163, "Sender Address");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](164, "input", 73);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](165, "div", 69)(166, "label", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](167, "Sender GST No(0)");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](168, "input", 74);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](169, "div", 75)(170, "input", 76);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("change", function ParcelbookingComponent_Template_input_change_170_listener($event) {
            return ctx.toggleSameAsSender($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](171, "label", 77);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](172, " Same as Receiver Details ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](173, "div", 78)(174, "div", 69)(175, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](176, "Receiver Name ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](177, "input", 79);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](178, "div", 69)(179, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](180, "Receiver Mobile Number ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](181, "input", 80);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](182, "div", 69)(183, "label", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](184, "Receiver Address ");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](185, "input", 81);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](186, "div", 69)(187, "label", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](188, "Receiver GST No(0)");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](189, "input", 82);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](190, "div", 17)(191, "div", 83)(192, "div", 17)(193, "div", 83)(194, "div", 17)(195, "div", 84)(196, "div", 85)(197, "div", 86)(198, "div", 87)(199, "div", 88)(200, "div", 89)(201, "h5", 90);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](202, "Booking Details Preview");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](203, "button", 91);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](204, "div", 92)(205, "div", 93)(206, "div", 17)(207, "div", 94)(208, "label", 95)(209, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](210, "From City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](211, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](212);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](213, "div", 94)(214, "label", 96)(215, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](216, "To City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](217, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](218);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](219, "div", 17)(220, "div", 94)(221, "label", 97)(222, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](223, "Pickup Branch:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](224, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](225);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](226, "div", 94)(227, "label", 98)(228, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](229, "Drop Branch:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](230, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](231);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](232, "div", 17)(233, "div", 94)(234, "label", 99)(235, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](236, "Booking Type:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](237, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](238);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](239, "div", 17)(240, "div", 94)(241, "label", 100)(242, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](243, "Sender Name:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](244, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](245);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](246, "div", 94)(247, "label", 101)(248, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](249, "Sender Mobile:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](250, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](251);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](252, "div", 17)(253, "div", 94)(254, "label", 100)(255, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](256, "receiverName Name:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](257, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](258);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](259, "div", 94)(260, "label", 101)(261, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](262, "receiver Mobile:");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](263, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](264);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](265, ParcelbookingComponent_div_265_Template, 19, 3, "div", 102);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](266, "div", 103)(267, "button", 104);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](268, "Cancel");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](269, "button", 105);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function ParcelbookingComponent_Template_button_click_269_listener() {
            return ctx.confirmBooking();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](270, "Confirm");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](271, "button", 105);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function ParcelbookingComponent_Template_button_click_271_listener() {
            ctx.form.markAllAsTouched();
            return ctx.openPreviewModal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](272, "Review booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()()()()()()()()();
        }
        if (rf & 2) {
          let tmp_15_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("pickupWalletBranch", ctx.form.value.pickUpBranch || null);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.packageLoading || ctx.dispatchLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx.packageLoading || ctx.dispatchLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.dispatchError);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.packageError);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("embedded", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.bookingSuccess);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.citydata);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.pdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("routeOrigin", ctx.form.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind2"](50, 32, ctx.citydata, ctx.form.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.dptype)("ngForTrackBy", ctx.optionName);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ((tmp_15_0 = ctx.form.get("bookingType")) == null ? null : tmp_15_0.value) === "credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](25);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.packages.controls);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpropertyInterpolate"]("value", ctx.sdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](32);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngModel", ctx.searchTerm);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.showDropdown && ctx.userList.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](56);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.fromCity);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.toCity);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.pickUpBranchName);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.dropBranchName);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.bookingType);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.senderName);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.senderMobile);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.receiverName);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.receiverMobile);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.modelData == null ? null : ctx.modelData.packages);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵattribute"]("data-bs-toggle", ctx.form.valid ? "modal" : null)("data-bs-target", ctx.form.valid ? "#exampleModal" : null);
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.OtherRouteCitiesPipe, _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_3__.DomesticPhoneDirective, _shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_2__.BillingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_12__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.MinValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroupName, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormArrayName, _angular_router__WEBPACK_IMPORTED_MODULE_11__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_11__.RouterLink, _Widgets_search_grn_number_search_grn_number_component__WEBPACK_IMPORTED_MODULE_4__.SearchGrnNumberComponent, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent],
      styles: [".form-after[_ngcontent-%COMP%]::after {\n  content: \" *\";\n  color: red;\n  font-weight: bold;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  color: #3C3C3C;\n  font-size: 15.17px;\n  font-family: Poppins;\n  font-weight: 500;\n  word-wrap: break-word;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n\n\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important; \n\n  color: white !important;\n}\n\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #2B478B !important; \n\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   .highlight-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #354F9E !important; \n\n  font-weight: bold;\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  color: black;\n}\n\n\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\ntd[_ngcontent-%COMP%] {\n  background: #8FA0C4;\n  color: white;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  background: #143374;\n  color: white;\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n  text-align: center;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(odd) {\n  background-color: #2B478B !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #3C5898 !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  background-color: #B0C4DE !important;\n  border: none;\n  color: black;\n  text-align: center;\n}\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\n.done[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n}\n\n.form-control[_ngcontent-%COMP%], .btn[_ngcontent-%COMP%] {\n  border-radius: 5px;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 15px;\n  }\n  .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  border-color: #143374 !important;\n}\n\n.select2-container[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  height: 34px !important;\n}\n\n.select2-container--default[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  border: 1px solid #ccc !important;\n  border-radius: 0px !important;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvY29tcG9uZW50cy9fYm9va2luZy1mb3JtLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvYXBwL0JyYW5jaC9wYXJjZWxib29raW5nL3BhcmNlbGJvb2tpbmcuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBRUE7RUFDSSxhQUFBO0VBQ0EsVUFBQTtFQUNBLGlCQUFBO0FDREo7O0FER0E7RUFDSSxjQUFBO0VBQ0osa0JBQUE7RUFDQSxvQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7QUNBQTs7QURLRTtFQUNFLHVCQUFBO0VBQ0EsZ0JBQUE7QUNGSjs7QURLRztFQUdDLGdCQUFBO0VBQ0EsTUFBQTtFQUNBLGFBQUE7QUNKSjs7QURRSTtFQUNJLFdBQUE7RUFDQSx5QkFBQTtBQ0xSOztBRFFJLDZCQUFBO0FBQ0E7RUFDSSxvQ0FBQSxFQUFBLGNBQUE7RUFDQSx1QkFBQTtBQ0xSOztBRFFJO0VBQ0ksYUFBQTtFQUNBLGtCQUFBO0VBQ0Esc0JBQUE7QUNMUjs7QURRSSxzQkFBQTtBQUNBO0VBQ0ksb0NBQUEsRUFBQSwwQkFBQTtFQUNBLFlBQUE7QUNMUjs7QURRSTtFQUNJLGFBQUE7RUFDQSxrQkFBQTtFQUNBLHNCQUFBO0FDTFI7O0FEUUk7RUFDSSxvQ0FBQSxFQUFBLDRCQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0FDTFI7O0FEUUk7RUFFSSxzQkFBQTtFQUNBLFlBQUE7QUNOUjs7QURTSSxrQkFBQTtBQUNBO0VBQ0kscUJBQUE7QUNOUjs7QURhSTtFQUNJLG1CQUFBO0VBQ0EsWUFBQTtBQ1ZSOztBRFlNO0VBQ0UsdUJBQUE7RUFDQSxnQkFBQTtBQ1RSOztBRFlPO0VBQ0MsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsYUFBQTtBQ1RSOztBRGVNO0VBQ0Usb0NBQUE7RUFDQSx1QkFBQTtFQUNBLGtCQUFBO0FDWlI7O0FEZ0JJO0VBQ0ksb0NBQUE7QUNiUjs7QURlSTtFQUNJLG9DQUFBO0FDWlI7O0FEY0k7RUFDSSxZQUFBO0FDWFI7O0FEYUk7RUFDSSxvQ0FBQTtFQUNBLFlBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7QUNWUjs7QURZSTtFQUNJLHFCQUFBO0FDVFI7O0FEWUk7RUFDSSxvQ0FBQTtFQUNBLHVCQUFBO0FDVFI7O0FEY0E7RUFDSSxrQkFBQTtBQ1hKOztBRGFBO0VBQ0k7SUFDSSxlQUFBO0lBQ0EsYUFBQTtFQ1ZOO0VEWUU7SUFDSSxXQUFBO0VDVk47QUFDRjtBRGFBO0VBQ0ksb0NBQUE7RUFDQSxnQ0FBQTtBQ1hKOztBRGVBO0VBQ0ksdUJBQUE7QUNaSjs7QURjQTtFQUNTLGlDQUFBO0VBQ0osNkJBQUE7QUNYTCIsInNvdXJjZXNDb250ZW50IjpbIlxyXG5cclxuLmZvcm0tYWZ0ZXI6OmFmdGVyIHtcclxuICAgIGNvbnRlbnQ6IFwiICpcIjsgXHJcbiAgICBjb2xvcjogcmVkO1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn1cclxuLmZvcm0tbGFiZWx7XHJcbiAgICBjb2xvcjogIzNDM0MzQztcclxuZm9udC1zaXplOiAxNS4xN3B4O1xyXG5mb250LWZhbWlseTogUG9wcGlucztcclxuZm9udC13ZWlnaHQ6IDUwMDtcclxud29yZC13cmFwOiBicmVhay13b3JkXHJcbn1cclxuLy8gbGthZG5jbGthZG5rbmRcclxuXHJcblxyXG4gIC5wcmltYXJ5e1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogYnJvd247XHJcbiAgICBwb3NpdGlvbjogc3RpY2t5O1xyXG4gIH1cclxuXHJcbiAgIHRoIHtcclxuICAgIC8vIGJhY2tncm91bmQ6ICMxNDMzNzQ7XHJcbiAgICAvLyBjb2xvcjogd2hpdGU7XHJcbiAgICBib3JkZXItcmFkaXVzOiAwO1xyXG4gICAgdG9wOiAwO1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuICB9XHJcblxyXG5cclxuICAgIC50YWJsZSB7XHJcbiAgICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgICAgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTtcclxuICAgIH1cclxuXHJcbiAgICAvKiBUYWJsZSBIZWFkZXIgKERhcmsgQmx1ZSkgKi9cclxuICAgIC50YWJsZSB0aGVhZCB0ciB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50OyAvKiBEYXJrIEJsdWUgKi9cclxuICAgICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICAgIH1cclxuXHJcbiAgICAudGFibGUgdGgge1xyXG4gICAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgICB9XHJcblxyXG4gICAgLyogTm9ybWFsIFRhYmxlIFJvd3MgKi9cclxuICAgIC50YWJsZSB0Ym9keSB0ciB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50OyAvKiBTbGlnaHRseSBsaWdodGVyIGJsdWUgKi9cclxuICAgICAgICBjb2xvcjogd2hpdGU7XHJcbiAgICB9XHJcblxyXG4gICAgLnRhYmxlIHRib2R5IHRkIHtcclxuICAgICAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xyXG4gICAgfVxyXG5cclxuICAgIC50YWJsZSB0Ym9keSAuaGlnaGxpZ2h0LXJvdyB0ZCB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzM1NEY5RSAhaW1wb3J0YW50OyAvKiBEaWZmZXJlbnQgc2hhZGUgb2YgYmx1ZSAqL1xyXG4gICAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIH1cclxuXHJcbiAgICAudGFibGUgdGJvZHkgaW5wdXQuZm9ybS1jb250cm9sIHtcclxuICAgICAgICAvLyBiYWNrZ3JvdW5kLWNvbG9yOiAjQjBDNERFICFpbXBvcnRhbnQ7IFxyXG4gICAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgICAgICAgY29sb3I6IGJsYWNrO1xyXG4gICAgfVxyXG5cclxuICAgIC8qIERlbGV0ZSBCdXR0b24gKi9cclxuICAgIC50ZXh0LWRhbmdlciB7XHJcbiAgICAgICAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG5cclxuXHJcblxyXG5cclxuXHJcbiAgICB0ZHtcclxuICAgICAgICBiYWNrZ3JvdW5kOiAjOEZBMEM0O1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgICAgfVxyXG4gICAgICAucHJpbWFyeXtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcclxuICAgICAgICBwb3NpdGlvbjogc3RpY2t5O1xyXG4gICAgICB9XHJcbiAgICBcclxuICAgICAgIHRoIHtcclxuICAgICAgICBiYWNrZ3JvdW5kOiAjMTQzMzc0O1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgICAgICBib3JkZXItcmFkaXVzOiAwO1xyXG4gICAgICAgIHRvcDogMDtcclxuICAgICAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgICB9XHJcbiAgICBcclxuICAgIFxyXG4gICAgICAgXHJcbiAgICBcclxuICAgICAgLnRhYmxlIHRoZWFkIHRyIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICBcclxuICAgIC50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQob2RkKSB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG4gICAgLnRhYmxlIHRib2R5IHRyOm50aC1jaGlsZChldmVuKSB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzNDNTg5OCAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG4gICAgLnRhYmxlIHRib2R5IHRkIHtcclxuICAgICAgICBjb2xvcjogd2hpdGU7XHJcbiAgICB9XHJcbiAgICAudGFibGUgaW5wdXQuZm9ybS1jb250cm9sIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjQjBDNERFICFpbXBvcnRhbnQ7XHJcbiAgICAgICAgYm9yZGVyOiBub25lO1xyXG4gICAgICAgIGNvbG9yOiBibGFjaztcclxuICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICB9XHJcbiAgICAudGV4dC1kYW5nZXIge1xyXG4gICAgICAgIGNvbG9yOiByZWQgIWltcG9ydGFudDtcclxuICAgIH1cclxuICAgIFxyXG4gICAgLmRvbmUge1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxuICAgICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICAgIFxyXG59XHJcblxyXG5cclxuLmZvcm0tY29udHJvbCwgLmJ0biB7XHJcbiAgICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbn1cclxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgICAuY29udGFpbmVyIHtcclxuICAgICAgICBtYXgtd2lkdGg6IDEwMCU7XHJcbiAgICAgICAgcGFkZGluZzogMTVweDtcclxuICAgIH1cclxuICAgIC5idG4ge1xyXG4gICAgICAgIHdpZHRoOiAxMDAlO1xyXG4gICAgfVxyXG59XHJcblxyXG4uYnRuLXByaW1hcnkge1xyXG4gICAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xyXG4gICAgYm9yZGVyLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcblxyXG4uc2VsZWN0Mi1jb250YWluZXIgLnNlbGVjdDItc2VsZWN0aW9uLS1zaW5nbGV7XHJcbiAgICBoZWlnaHQ6MzRweCAhaW1wb3J0YW50O1xyXG59XHJcbi5zZWxlY3QyLWNvbnRhaW5lci0tZGVmYXVsdCAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZXtcclxuICAgICAgICAgYm9yZGVyOiAxcHggc29saWQgI2NjYyAhaW1wb3J0YW50OyBcclxuICAgICBib3JkZXItcmFkaXVzOiAwcHggIWltcG9ydGFudDsgXHJcbn1cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG4iLCIuZm9ybS1hZnRlcjo6YWZ0ZXIge1xuICBjb250ZW50OiBcIiAqXCI7XG4gIGNvbG9yOiByZWQ7XG4gIGZvbnQtd2VpZ2h0OiBib2xkO1xufVxuXG4uZm9ybS1sYWJlbCB7XG4gIGNvbG9yOiAjM0MzQzNDO1xuICBmb250LXNpemU6IDE1LjE3cHg7XG4gIGZvbnQtZmFtaWx5OiBQb3BwaW5zO1xuICBmb250LXdlaWdodDogNTAwO1xuICB3b3JkLXdyYXA6IGJyZWFrLXdvcmQ7XG59XG5cbi5wcmltYXJ5IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogYnJvd247XG4gIHBvc2l0aW9uOiBzdGlja3k7XG59XG5cbnRoIHtcbiAgYm9yZGVyLXJhZGl1czogMDtcbiAgdG9wOiAwO1xuICBwYWRkaW5nOiAxMHB4O1xufVxuXG4udGFibGUge1xuICB3aWR0aDogMTAwJTtcbiAgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTtcbn1cblxuLyogVGFibGUgSGVhZGVyIChEYXJrIEJsdWUpICovXG4udGFibGUgdGhlYWQgdHIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7IC8qIERhcmsgQmx1ZSAqL1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbn1cblxuLnRhYmxlIHRoIHtcbiAgcGFkZGluZzogMTBweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xufVxuXG4vKiBOb3JtYWwgVGFibGUgUm93cyAqL1xuLnRhYmxlIHRib2R5IHRyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50OyAvKiBTbGlnaHRseSBsaWdodGVyIGJsdWUgKi9cbiAgY29sb3I6IHdoaXRlO1xufVxuXG4udGFibGUgdGJvZHkgdGQge1xuICBwYWRkaW5nOiAxMHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG59XG5cbi50YWJsZSB0Ym9keSAuaGlnaGxpZ2h0LXJvdyB0ZCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzNTRGOUUgIWltcG9ydGFudDsgLyogRGlmZmVyZW50IHNoYWRlIG9mIGJsdWUgKi9cbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnRhYmxlIHRib2R5IGlucHV0LmZvcm0tY29udHJvbCB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG4gIGNvbG9yOiBibGFjaztcbn1cblxuLyogRGVsZXRlIEJ1dHRvbiAqL1xuLnRleHQtZGFuZ2VyIHtcbiAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xufVxuXG50ZCB7XG4gIGJhY2tncm91bmQ6ICM4RkEwQzQ7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnByaW1hcnkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcbiAgcG9zaXRpb246IHN0aWNreTtcbn1cblxudGgge1xuICBiYWNrZ3JvdW5kOiAjMTQzMzc0O1xuICBjb2xvcjogd2hpdGU7XG4gIGJvcmRlci1yYWRpdXM6IDA7XG4gIHRvcDogMDtcbiAgcGFkZGluZzogMTBweDtcbn1cblxuLnRhYmxlIHRoZWFkIHRyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4udGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKG9kZCkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQoZXZlbikge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0Ym9keSB0ZCB7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnRhYmxlIGlucHV0LmZvcm0tY29udHJvbCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcbiAgYm9yZGVyOiBub25lO1xuICBjb2xvcjogYmxhY2s7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLnRleHQtZGFuZ2VyIHtcbiAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xufVxuXG4uZG9uZSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcbiAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG59XG5cbi5mb3JtLWNvbnRyb2wsIC5idG4ge1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG59XG5cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuY29udGFpbmVyIHtcbiAgICBtYXgtd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogMTVweDtcbiAgfVxuICAuYnRuIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgfVxufVxuLmJ0bi1wcmltYXJ5IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBib3JkZXItY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcbn1cblxuLnNlbGVjdDItY29udGFpbmVyIC5zZWxlY3QyLXNlbGVjdGlvbi0tc2luZ2xlIHtcbiAgaGVpZ2h0OiAzNHB4ICFpbXBvcnRhbnQ7XG59XG5cbi5zZWxlY3QyLWNvbnRhaW5lci0tZGVmYXVsdCAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZSB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2MgIWltcG9ydGFudDtcbiAgYm9yZGVyLXJhZGl1czogMHB4ICFpbXBvcnRhbnQ7XG59Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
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
//# sourceMappingURL=src_app_Branch_parcelbooking_parcelbooking_component_ts.js.map