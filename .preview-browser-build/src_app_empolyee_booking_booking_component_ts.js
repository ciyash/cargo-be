"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_empolyee_booking_booking_component_ts"],{

/***/ 83423:
/*!*******************************************************!*\
  !*** ./src/app/empolyee/booking/booking.component.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BookingComponent: () => (/* binding */ BookingComponent)
/* harmony export */ });
/* harmony import */ var src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../shared/route-cities.module */ 36805);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _Branch_Widgets_search_grn_number_search_grn_number_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../Branch/Widgets/search-grn-number/search-grn-number.component */ 12655);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../USER/header/header.component */ 36986);
/* harmony import */ var _shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../shared/billing/billing.component */ 96532);
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ngx-toastr */ 54285);
/* harmony import */ var src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/service/admin.service */ 95832);
















const _c0 = ["selectElem"];
const _c1 = ["pickupbranch"];
const _c2 = ["selectElem2"];
const _c3 = ["droupbranch"];
const _c4 = ["Company"];
function BookingComponent_small_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "small", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, "Loading dispatch & package types...");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
}
function BookingComponent_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "p", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx_r1.dispatchError);
  }
}
function BookingComponent_p_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "p", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx_r2.packageError);
  }
}
function BookingComponent_div_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 108);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, " Successfully created booking! ");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](2, "button", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
}
function BookingComponent_option_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r15 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("value", row_r15.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](row_r15.cityName);
  }
}
function BookingComponent_option_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row1_r16 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("value", row1_r16.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", row1_r16.name, " ");
  }
}
function BookingComponent_option_59_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const dp_r17 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("value", dp_r17.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](dp_r17.name);
  }
}
function BookingComponent_div_78_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r19 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("value", row_r19.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](row_r19.name);
  }
}
function BookingComponent_div_78_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 111)(1, "label", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](2, "Credit party");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "select", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("change", function BookingComponent_div_78_Template_select_change_3_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r21);
      const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r20.onCompanySelect($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5, "Select credit party");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](6, BookingComponent_div_78_option_6_Template, 2, 2, "option", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r11.companyList);
  }
}
function BookingComponent_tr_103_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "option", 110);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const pack_r27 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("value", pack_r27.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"]("", pack_r27.name, " ");
  }
}
function BookingComponent_tr_103_button_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r29 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "button", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function BookingComponent_tr_103_button_17_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r29);
      const ctx_r28 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r28.addOrderItem());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1, " Add + ");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
}
function BookingComponent_tr_103_a_18_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "a", 123);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function BookingComponent_tr_103_a_18_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r32);
      const i_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]().index;
      const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r30.removeBarcodeData(i_r23));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](1, "i", 124);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
}
function BookingComponent_tr_103_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "tr", 113)(1, "td")(2, "input", 114);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("input", function BookingComponent_tr_103_Template_input_input_2_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r34);
      const i_r23 = restoredCtx.index;
      const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r33.calculateTotal(i_r23));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](3, "td")(4, "select", 115)(5, "option", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](6, "Select Package Type");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](7, BookingComponent_tr_103_option_7_Template, 2, 2, "option", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](9, "input", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](11, "input", 117);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](12, "td")(13, "input", 118);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("input", function BookingComponent_tr_103_Template_input_input_13_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r34);
      const i_r23 = restoredCtx.index;
      const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r35.calculateTotal(i_r23));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](14, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](15, "input", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](16, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](17, BookingComponent_tr_103_button_17_Template, 2, 0, "button", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](18, BookingComponent_tr_103_a_18_Template, 2, 0, "a", 121);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const i_r23 = ctx.index;
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("formGroupName", i_r23);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r12.packdata)("ngForTrackBy", ctx_r12.optionName);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", i_r23 === 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", i_r23 > 0);
  }
}
function BookingComponent_ul_145_li_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r39 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "li", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function BookingComponent_ul_145_li_1_Template_li_click_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵrestoreView"](_r39);
      const user_r37 = restoredCtx.$implicit;
      const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresetView"](ctx_r38.selectUser(user_r37));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const user_r37 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate1"](" ", user_r37.name, " ");
  }
}
function BookingComponent_ul_145_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "ul", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](1, BookingComponent_ul_145_li_1_Template, 2, 1, "li", 126);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx_r13.userList);
  }
}
function BookingComponent_div_254_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](0, "div", 17)(1, "div", 18)(2, "label", 128)(3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](4, "Quantity:");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](7, "div", 18)(8, "label", 129)(9, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](10, "Package Type:");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](11, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](13, "div", 18)(14, "label", 130)(15, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](16, "Unit Price:");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](17, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const package_r40 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](package_r40.quantity);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](package_r40.packageType);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](package_r40.unitPrice);
  }
}
class BookingComponent {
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
  constructor(fb, api, toastr, router, admin) {
    this.fb = fb;
    this.api = api;
    this.toastr = toastr;
    this.router = router;
    this.admin = admin;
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
    this.form = this.fb.group({
      fromCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      toCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      pickUpBranch: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      dropBranch: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      dispatchType: [''],
      bookingType: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      senderName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      senderMobile: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      senderAddress: [''],
      senderGST: [''],
      receiverName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      receiverMobile: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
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
      toCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required]
    });
  }
  ngOnInit() {
    this.getProfileData();
    this.getAllCompany();
    this.api.GetCities().subscribe(res => {
      this.citydata = res;
    });
    //get branches
    this.api.GetBranch().subscribe(res => {
      this.branchdata = res;
    });
    //get Packages
    this.loadBookingOptions();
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
        this.onDropBranchSelect({
          target: {
            value: selectedDropBranch
          }
        });
      });
    }, 0);
  }
  getProfileData() {
    this.api.GetProfileData().subscribe(res => {
      this.ffdata = res.branchId;
      this.pfdata = res.branchId.city;
      this.profileData = res;
      // Update form controls with profile data
      this.form.patchValue({
        fromCity: this.pfdata || '',
        pickUpBranch: this.ffdata?.branchUniqueId || '' // Set pickUpBranch to branchUniqueId
      });
      // Fetch service charges after setting fromCity
      this.fetchServiceCharges();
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
  onFromcitySelect(event) {
    const cityName = event.target.value;
    if (cityName) {
      this.api.GetBranchbyCity(cityName).subscribe(res => {
        this.pdata = res;
        this.fetchServiceCharges();
      }, error => {
        console.error('Error fetching branches:', error);
      });
    } else {
      this.pdata = [];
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
      quantity: [1, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      packageType: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
      unitPrice: [0, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.Validators.required],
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
  // openPreviewModal() {
  //   if (this.form.valid) {
  //     const orderDataToSend = this.packages.value.map((item: any) => ({
  //       quantity: item.quantity,
  //       packageType: item.packageType,
  //       contains: item.contains,
  //       weight: item.weight,
  //       unitPrice: item.unitPrice,
  //       totalPrice: item.totalPrice
  //     }));
  //     const pickupBranchId = this.form.value.pickUpBranch;
  //     const dropBranchId = this.form.value.dropBranch;
  //     const pickupBranchName = this.pdata.find((b: any) => b.branchUniqueId === pickupBranchId)?.name || "N/A";
  //     const dropBranchName = this.tbcdata.find((b: any) => b.branchUniqueId === dropBranchId)?.name || "N/A";
  //     this.modelData = {
  //       fromCity: this.form.value.fromCity,
  //       toCity: this.form.value.toCity,
  //       pickUpBranch: pickupBranchId,
  //       dropBranch: dropBranchId,
  //       pickUpBranchName: pickupBranchName,
  //       dropBranchName: dropBranchName,
  //       dispatchType: this.form.value.dispatchType,
  //       bookingType: this.form.value.bookingType,
  //       senderName: this.form.value.senderName,
  //       senderMobile: this.form.value.senderMobile,
  //       senderAddress: this.form.value.senderAddress,
  //       senderGst: this.form.value.senderGST || "",
  //       receiverName: this.form.value.receiverName,
  //       receiverMobile: this.form.value.receiverMobile,
  //       receiverAddress: this.form.value.receiverAddress,
  //       receiverGst: this.form.value.receiverGST || "",
  //       packages: orderDataToSend,
  //       serviceCharges: this.form.value.serviceCharges,
  //       hamaliCharges: this.form.value.hamaliCharges,
  //       doorDeliveryCharges: this.form.value.doorDeliveryCharges,
  //       doorPickupCharges: this.form.value.doorPickupCharges,
  //       valueOfGoods: this.form.value.valueOfGoods,
  //       grandTotal: this.form.value.grandTotal,
  //       agent:this.form.value.agent
  //     };
  //     // Then open modal using Bootstrap JS if needed (or it's already bound by button trigger)
  //     console.log("Preview Data:", this.modelData);
  //   } else {
  //     this.toastr.warning("Please fill all required fields before previewing.", "Form Incomplete");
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
      // Safely retrieve branch names
      const pickupBranchName = this.pdata && this.pdata.length ? this.pdata.find(b => b.branchUniqueId === pickupBranchId)?.name || "N/A" : "N/A";
      const dropBranchName = this.tbcdata && this.tbcdata.length ? this.tbcdata.find(b => b.branchUniqueId === dropBranchId)?.name || "N/A" : "N/A";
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
    } else {
      this.toastr.warning("Please fill all required fields before previewing.", "Form Incomplete");
    }
  }
  confirmBooking() {
    this.add();
  }
  // add() {
  //   console.log("Form Data Before Submission:", this.form.value);
  //   if (this.form.valid) {
  //     const orderDataToSend = this.packages.value.map((item: any) => ({
  //       quantity: item.quantity,
  //       packageType: item.packageType,
  //       contains: item.contains,
  //       weight: item.weight,
  //       unitPrice: item.unitPrice,
  //       totalPrice: item.totalPrice
  //     }));
  //     const pickupBranchId = this.form.value.pickUpBranch;
  //   const dropBranchId = this.form.value.dropBranch;
  //   // Find branch names by ID
  //   const pickupBranchName = this.pdata.find((b: any) => b.branchUniqueId === pickupBranchId)?.name || "N/A";
  //   const dropBranchName = this.tbcdata.find((b: any) => b.branchUniqueId === dropBranchId)?.name || "N/A";
  //     const val: any = {
  //       fromCity: this.form.value.fromCity,
  //       toCity: this.form.value.toCity,
  //       pickUpBranchName: pickupBranchName,
  //       dropBranchName: dropBranchName,
  //       pickUpBranch: this.form.value.pickUpBranch || "N/A",
  //       dropBranch: this.form.value.dropBranch,
  //       dispatchType: this.form.value.dispatchType,
  //       bookingType: this.form.value.bookingType,
  //       senderName: this.form.value.senderName,
  //       senderMobile: this.form.value.senderMobile,
  //       senderAddress: this.form.value.senderAddress,
  //       senderGst: this.form.value.senderGST || "",  // Default empty string
  //       receiverName: this.form.value.receiverName,
  //       receiverMobile: this.form.value.receiverMobile,
  //       receiverAddress: this.form.value.receiverAddress,
  //       receiverGst: this.form.value.receiverGST || "",  // Default empty string
  //       packages: orderDataToSend,
  //       serviceCharges: this.form.value.serviceCharges,
  //       hamaliCharges: this.form.value.hamaliCharges,
  //       doorDeliveryCharges: this.form.value.doorDeliveryCharges,
  //       doorPickupCharges: this.form.value.doorPickupCharges,
  //       valueOfGoods: this.form.value.valueOfGoods,
  //       grandTotal: this.form.value.grandTotal,
  //       agent:this.form.value.agent
  //     };
  //     console.log("Final Data to Submit:", val);
  //     this.modelData = val;
  //     this.api.createBooking(val).subscribe(
  //       (response: any) => {
  //         console.log("Parcel saved successfully:", response);
  //         if (response?.data?.grnNo) {
  //           this.gdata = response.data;
  //           console.log("GRN Number:", this.gdata.grnNo);
  //           this.toastr.success("Parcel Booked Successfully", "Success");
  //           // this.router.navigateByUrl(`/printgrn/${this.gdata.grnNo}`);
  //           this.router.navigateByUrl(`/printgrn/${this.gdata.grnNo}`).then(() => {
  //             window.location.reload();
  //           });
  //         } else {
  //           console.error("❌ Error: grnNo not found in response.");
  //           this.toastr.warning("Booking successful, but grnNo is missing.", "Warning");
  //         }
  //       },
  //       (error) => {
  //         console.error("❌ Error saving order:", error);
  //         this.toastr.error(error.error?.message || "Failed to book the parcel. Please try again.", error.status === 402 ? "Upgrade required" : "Error");
  //       }
  //     );
  //   }
  // }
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
      const pickupBranchName = this.pdata?.find(b => b.branchUniqueId === pickupBranchId)?.name || "N/A";
      const dropBranchName = this.tbcdata?.find(b => b.branchUniqueId === dropBranchId)?.name || "N/A";
      const val = {
        fromCity: this.form.value.fromCity,
        toCity: this.form.value.toCity,
        pickUpBranchName: pickupBranchName,
        dropBranchName: dropBranchName,
        pickUpBranch: this.form.value.pickUpBranch,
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
        if (response?.data?.grnNo) {
          this.gdata = response.data;
          this.billing?.load();
          this.toastr.success("Parcel Booked Successfully", "Success");
          this.router.navigateByUrl(`/employee-printgrn/${this.gdata.grnNo}`).then(() => {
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
    } else {
      this.toastr.warning("Please fill all required fields", "Form Incomplete");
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
    this.ɵfac = function BookingComponent_Factory(t) {
      return new (t || BookingComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_5__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_9__.ToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdirectiveInject"](src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_6__.AdminService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵdefineComponent"]({
      type: BookingComponent,
      selectors: [["app-booking"]],
      viewQuery: function BookingComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuery"](_shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_3__.BillingComponent, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuery"](_c1, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuery"](_c2, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuery"](_c3, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵviewQuery"](_c4, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵloadQuery"]()) && (ctx.billing = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵloadQuery"]()) && (ctx.selectElem = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵloadQuery"]()) && (ctx.pickupbranch = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵloadQuery"]()) && (ctx.selectElem2 = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵloadQuery"]()) && (ctx.droupbranch = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵloadQuery"]()) && (ctx.Company = _t.first);
        }
      },
      hostBindings: function BookingComponent_HostBindings(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("focus", function BookingComponent_focus_HostBindingHandler() {
            return ctx.loadBookingOptions();
          }, false, _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵresolveWindow"]);
        }
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵStandaloneFeature"]],
      decls: 262,
      vars: 32,
      consts: [[3, "pickupWalletBranch"], [1, "container", "mb-2"], [1, "d-flex", "align-items-center", "justify-content-end", "gap-2"], ["class", "text-muted", 4, "ngIf"], ["type", "button", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "disabled", "click"], ["class", "text-danger small mb-1", "role", "alert", 4, "ngIf"], [1, "container"], [3, "embedded"], [1, "text-center", 2, "color", "#3C3C3C", "font-size", "20px", "font-family", "Poppins", "font-weight", "500", "text-decoration", "underline", "word-wrap", "break-word"], [1, "container", "d-flex", "justify-content-end", "mt-2"], ["routerLink", "/courier-booking", 1, "btn", "btn-outline-primary"], [1, "container", "mt-4"], [1, "card", "p-4"], [3, "formGroup"], [1, "cn-form-section", 2, "border-top", "0", "margin-top", "0", "padding-top", "0"], [1, "section-number"], ["class", "alert alert-success alert-dismissible fade show", "role", "alert", 4, "ngIf"], [1, "row"], [1, "col-md-4"], [1, "form-label", "form-after"], ["type", "text", "formControlName", "fromCity", "readonly", "", 1, "form-control"], ["type", "text", "readonly", "", 1, "form-control", 3, "value"], ["type", "hidden", "formControlName", "pickUpBranch"], ["formControlName", "toCity", 1, "form-select", "form-select-sm", 3, "routeOrigin"], ["selectElem2", ""], ["value", "", "selected", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "dropBranch", 1, "form-select", "form-select-sm"], ["droupbranch", ""], [1, "form-label"], ["formControlName", "dispatchType", 1, "form-select", "form-select-sm"], ["dispatchtype", ""], ["value", ""], [3, "value", 4, "ngFor", "ngForOf", "ngForTrackBy"], ["formControlName", "bookingType", 1, "form-select", "form-select-sm"], ["bookingtype", ""], ["value", "paid"], ["value", "toPay"], ["value", "credit"], ["value", "CLR"], ["value", "FOC"], ["class", "mt-2", 4, "ngIf"], [1, "cn-form-section"], ["formArrayName", "packages"], [1, "table-responsive"], [1, "table", "table-striped"], [1, "form-after"], [3, "formGroupName", 4, "ngFor", "ngForOf"], [1, "booking-charges"], [1, "charge-field"], ["for", "booking-tax"], ["id", "booking-tax", "type", "number", "readonly", "", 1, "form-control"], ["for", "booking-service"], ["id", "booking-service", "type", "number", "formControlName", "serviceCharges", 1, "form-control", 3, "value", "input"], ["for", "booking-hamali"], ["id", "booking-hamali", "type", "number", "formControlName", "hamaliCharges", 1, "form-control", 3, "input"], ["for", "booking-delivery"], ["id", "booking-delivery", "type", "number", "formControlName", "doorDeliveryCharges", 1, "form-control", 3, "input"], ["for", "booking-pickup"], ["id", "booking-pickup", "type", "number", "formControlName", "doorPickupCharges", 1, "form-control", 3, "input"], ["for", "booking-value"], ["id", "booking-value", "type", "number", "formControlName", "valueOfGoods", 1, "form-control"], [1, "charge-field", "charge-total"], ["for", "booking-total"], ["id", "booking-total", "type", "number", "formControlName", "grandTotal", "readonly", "", 1, "form-control"], [1, "container", "mt-0"], [1, "col-lg-12"], [1, "row", "mt-3"], [1, "col-md-3"], ["type", "text", "formControlName", "senderName", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange", "input", "blur"], ["class", "dropdown-menu show", 4, "ngIf"], ["formControlName", "senderMobile", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "senderAddress", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "senderGST", 1, "form-control", "form-select-sm"], [1, "form-check", "mt-0"], ["type", "checkbox", "id", "sameAsSender", 1, "form-check-input", 3, "change"], ["for", "sameAsSender", 1, "form-check-label"], [1, "row", "mt-0"], ["type", "text", "formControlName", "receiverName", 1, "form-control", "form-select-sm"], ["formControlName", "receiverMobile", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "receiverAddress", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "receiverGst", 1, "form-control", "form-select-sm"], [1, "col-md-10"], [1, "col-md-5", "pt-1"], [1, "d-grid", "gap-2", "col-12", "mx-auto", "mt-4"], ["id", "exampleModal", "tabindex", "-1", "aria-labelledby", "exampleModalLabel", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-dialog", "modal-xl"], [1, "modal-content"], [1, "modal-header"], ["id", "exampleModalLabel", 1, "modal-title"], ["type", "button", "data-bs-dismiss", "modal", "aria-label", "Close", 1, "btn-close"], [1, "modal-body"], [1, "container", "text-center"], [1, "col-md-6"], ["for", "fromCity"], ["for", "toCity"], ["for", "pickUpBranch"], ["for", "dropBranch"], ["for", "bookingType"], ["for", "senderName"], ["for", "senderMobile"], ["class", "row", 4, "ngFor", "ngForOf"], [1, "modal-footer"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn", "btn-secondary"], ["type", "button", 1, "btn", "btn-primary", 3, "click"], ["type", "button", "data-bs-toggle", "modal", "data-bs-target", "#exampleModal", 1, "btn", "btn-primary", 3, "click"], [1, "text-muted"], ["role", "alert", 1, "text-danger", "small", "mb-1"], ["role", "alert", 1, "alert", "alert-success", "alert-dismissible", "fade", "show"], ["type", "button", "data-bs-dismiss", "alert", "aria-label", "Close", 1, "btn-close"], [3, "value"], [1, "mt-2"], ["formControlName", "agent", 1, "form-select", "form-select-sm", 3, "change"], [3, "formGroupName"], ["type", "text", "formControlName", "quantity", 1, "form-control", "form-select-sm", 3, "input"], ["formControlName", "packageType", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "contains", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "weight", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "unitPrice", 1, "form-control", "form-select-sm", 3, "input"], ["type", "text", "formControlName", "totalPrice", "readonly", "", 1, "form-control", "form-select-sm"], ["type", "button", "class", "btn btn-success btn-sm", 3, "click", 4, "ngIf"], ["class", "text-white", "style", "cursor: pointer;", 3, "click", 4, "ngIf"], ["type", "button", 1, "btn", "btn-success", "btn-sm", 3, "click"], [1, "text-white", 2, "cursor", "pointer", 3, "click"], [1, "fa", "fa-trash"], [1, "dropdown-menu", "show"], ["class", "dropdown-item", 3, "click", 4, "ngFor", "ngForOf"], [1, "dropdown-item", 3, "click"], ["for", "quantity"], ["for", "packageType"], ["for", "unitPrice"]],
      template: function BookingComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](0, "app-header", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](3, BookingComponent_small_3_Template, 2, 0, "small", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](4, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function BookingComponent_Template_button_click_4_listener() {
            return ctx.loadBookingOptions();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](5, "Refresh lists");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](6, BookingComponent_p_6_Template, 2, 1, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](7, BookingComponent_p_7_Template, 2, 1, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](8, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](9, "app-billing");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](10, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](11, "app-search-grn-number", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](12, "h4", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](13, "Parcel Booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](14, "div", 9)(15, "a", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](16, "Book with Delhivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](17, "div", 11)(18, "div", 12)(19, "form", 13)(20, "div", 14)(21, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](22, "01");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](23, "Shipment route & booking details");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](24, BookingComponent_div_24_Template, 3, 0, "div", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](25, "div", 17)(26, "div", 18)(27, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](28, "From City");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](29, "input", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](30, "div", 18)(31, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](32, "Pickup Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](33, "input", 21)(34, "input", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](35, "div", 18)(36, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](37, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](38, "select", 23, 24)(40, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](41, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](42, BookingComponent_option_42_Template, 2, 2, "option", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipe"](43, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](44, "div", 18)(45, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](46, "Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](47, "select", 27, 28)(49, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](50, "Select Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](51, BookingComponent_option_51_Template, 2, 2, "option", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](52, "div", 18)(53, "label", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](54, "Dispatch Type ");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](55, "select", 30, 31)(57, "option", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](58, "Select Dispatch Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](59, BookingComponent_option_59_Template, 2, 2, "option", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](60, "div", 18)(61, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](62, "Booking Type ");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](63, "select", 34, 35)(65, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](66, "Select Booking Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](67, "option", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](68, "Paid");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](69, "option", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](70, "To Pay");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](71, "option", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](72, "Credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](73, "option", 39);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](74, "CLR");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](75, "option", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](76, "Free of Cost");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](77, "div", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](78, BookingComponent_div_78_Template, 7, 1, "div", 41);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](79, "div", 42)(80, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](81, "02");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](82, "Package details");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](83, "div", 43)(84, "div", 44)(85, "table", 45)(86, "thead")(87, "tr")(88, "th", 46);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](89, "Qty");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](90, "th", 46);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](91, "Package");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](92, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](93, "Contains");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](94, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](95, "Weight");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](96, "th", 46);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](97, "Unit Price");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](98, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](99, "Total Price");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](100, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](101, "Action");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](102, "tbody");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](103, BookingComponent_tr_103_Template, 19, 5, "tr", 47);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](104, "div", 42)(105, "span", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](106, "03");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](107, "Charges & payment summary");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](108, "div", 48)(109, "div", 49)(110, "label", 50);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](111, "GST");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](112, "input", 51);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](113, "div", 49)(114, "label", 52);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](115, "Service charges");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](116, "input", 53);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("input", function BookingComponent_Template_input_input_116_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](117, "div", 49)(118, "label", 54);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](119, "Hamali charges");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](120, "input", 55);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("input", function BookingComponent_Template_input_input_120_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](121, "div", 49)(122, "label", 56);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](123, "Door delivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](124, "input", 57);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("input", function BookingComponent_Template_input_input_124_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](125, "div", 49)(126, "label", 58);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](127, "Door pickup");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](128, "input", 59);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("input", function BookingComponent_Template_input_input_128_listener() {
            return ctx.calculateGrandTotal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](129, "div", 49)(130, "label", 60);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](131, "Value of goods");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](132, "input", 61);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](133, "div", 62)(134, "label", 63);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](135, "Grand total");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](136, "input", 64);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](137, "div", 65)(138, "div", 17)(139, "div", 66)(140, "div", 67)(141, "div", 68)(142, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](143, "Sender Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](144, "input", 69);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("ngModelChange", function BookingComponent_Template_input_ngModelChange_144_listener($event) {
            return ctx.searchTerm = $event;
          })("input", function BookingComponent_Template_input_input_144_listener() {
            return ctx.searchUser();
          })("blur", function BookingComponent_Template_input_blur_144_listener() {
            return ctx.hideDropdown();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](145, BookingComponent_ul_145_Template, 2, 1, "ul", 70);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](146, "div", 68)(147, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](148, "Sender Mobile Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](149, "input", 71);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](150, "div", 68)(151, "label", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](152, "Sender Address");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](153, "input", 72);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](154, "div", 68)(155, "label", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](156, "Sender GST No(0)");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](157, "input", 73);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](158, "div", 74)(159, "input", 75);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("change", function BookingComponent_Template_input_change_159_listener($event) {
            return ctx.toggleSameAsSender($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](160, "label", 76);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](161, " Same as Receiver Details ");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](162, "div", 77)(163, "div", 68)(164, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](165, "Receiver Name ");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](166, "input", 78);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](167, "div", 68)(168, "label", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](169, "Receiver Mobile Number ");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](170, "input", 79);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](171, "div", 68)(172, "label", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](173, "Receiver Address ");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](174, "input", 80);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](175, "div", 68)(176, "label", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](177, "Receiver GST No(0)");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](178, "input", 81);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](179, "div", 17)(180, "div", 82)(181, "div", 17)(182, "div", 82)(183, "div", 17)(184, "div", 83)(185, "div", 84)(186, "div", 85)(187, "div", 86)(188, "div", 87)(189, "div", 88)(190, "h5", 89);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](191, "Booking Details Preview");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelement"](192, "button", 90);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](193, "div", 91)(194, "div", 92)(195, "div", 17)(196, "div", 93)(197, "label", 94)(198, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](199, "From City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](200, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](201);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](202, "div", 93)(203, "label", 95)(204, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](205, "To City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](206, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](207);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](208, "div", 17)(209, "div", 93)(210, "label", 96)(211, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](212, "Pickup Branch:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](213, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](214);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](215, "div", 93)(216, "label", 97)(217, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](218, "Drop Branch:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](219, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](220);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](221, "div", 17)(222, "div", 93)(223, "label", 98)(224, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](225, "Booking Type:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](226, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](227);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](228, "div", 17)(229, "div", 93)(230, "label", 99)(231, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](232, "Sender Name:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](233, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](234);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](235, "div", 93)(236, "label", 100)(237, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](238, "Sender Mobile:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](239, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](240);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](241, "div", 17)(242, "div", 93)(243, "label", 99)(244, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](245, "receiverName Name:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](246, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](247);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](248, "div", 93)(249, "label", 100)(250, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](251, "receiver Mobile:");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](252, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](253);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtemplate"](254, BookingComponent_div_254_Template, 19, 3, "div", 101);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](255, "div", 102)(256, "button", 103);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](257, "Cancel");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](258, "button", 104);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function BookingComponent_Template_button_click_258_listener() {
            return ctx.confirmBooking();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](259, "Confirm");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementStart"](260, "button", 105);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵlistener"]("click", function BookingComponent_Template_button_click_260_listener() {
            return ctx.openPreviewModal();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtext"](261, "Submit");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵelementEnd"]()()()()()()()()()()();
        }
        if (rf & 2) {
          let tmp_14_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("pickupWalletBranch", ctx.form.value.pickUpBranch || null);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.packageLoading || ctx.dispatchLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("disabled", ctx.packageLoading || ctx.dispatchLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.dispatchError);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.packageError);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("embedded", true);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.bookingSuccess);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("value", (ctx.ffdata == null ? null : ctx.ffdata.name) || "");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("routeOrigin", ctx.form.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpipeBind2"](43, 29, ctx.citydata, ctx.form.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx.dptype)("ngForTrackBy", ctx.optionName);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](19);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ((tmp_14_0 = ctx.form.get("bookingType")) == null ? null : tmp_14_0.value) === "credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](25);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx.packages.controls);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵpropertyInterpolate"]("value", ctx.sdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](28);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngModel", ctx.searchTerm);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngIf", ctx.showDropdown && ctx.userList.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](56);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.fromCity);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.toCity);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.pickUpBranchName);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.dropBranchName);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.bookingType);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.senderName);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.senderMobile);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.receiverName);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵtextInterpolate"](ctx.modelData == null ? null : ctx.modelData.receiverMobile);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_7__["ɵɵproperty"]("ngForOf", ctx.modelData == null ? null : ctx.modelData.packages);
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.OtherRouteCitiesPipe, _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_4__.DomesticPhoneDirective, _shared_billing_billing_component__WEBPACK_IMPORTED_MODULE_3__.BillingComponent, _angular_common__WEBPACK_IMPORTED_MODULE_11__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_11__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_8__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_8__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormControlName, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormGroupName, _angular_forms__WEBPACK_IMPORTED_MODULE_8__.FormArrayName, _angular_router__WEBPACK_IMPORTED_MODULE_10__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_10__.RouterLink, _Branch_Widgets_search_grn_number_search_grn_number_component__WEBPACK_IMPORTED_MODULE_1__.SearchGrnNumberComponent, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_2__.HeaderComponent],
      styles: [".form-after[_ngcontent-%COMP%]::after {\n  content: \" *\";\n  color: red;\n  font-weight: bold;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  color: #3C3C3C;\n  font-size: 15.17px;\n  font-family: Poppins;\n  font-weight: 500;\n  word-wrap: break-word;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n\n\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important; \n\n  color: white !important;\n}\n\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #2B478B !important; \n\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   .highlight-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #354F9E !important; \n\n  font-weight: bold;\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  color: black;\n}\n\n\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\ntd[_ngcontent-%COMP%] {\n  background: #8FA0C4;\n  color: white;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  background: #143374;\n  color: white;\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n  text-align: center;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(odd) {\n  background-color: #2B478B !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #3C5898 !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  background-color: #B0C4DE !important;\n  border: none;\n  color: black;\n  text-align: center;\n}\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\n.done[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n}\n\n.form-control[_ngcontent-%COMP%], .btn[_ngcontent-%COMP%] {\n  border-radius: 5px;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 15px;\n  }\n  .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  border-color: #143374 !important;\n}\n\n.select2-container[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  height: 34px !important;\n}\n\n.select2-container--default[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  border: 1px solid #ccc !important;\n  border-radius: 0px !important;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvY29tcG9uZW50cy9fYm9va2luZy1mb3JtLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvYXBwL2VtcG9seWVlL2Jvb2tpbmcvYm9va2luZy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFFQTtFQUNJLGFBQUE7RUFDQSxVQUFBO0VBQ0EsaUJBQUE7QUNESjs7QURHQTtFQUNJLGNBQUE7RUFDSixrQkFBQTtFQUNBLG9CQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtBQ0FBOztBREtFO0VBQ0UsdUJBQUE7RUFDQSxnQkFBQTtBQ0ZKOztBREtHO0VBR0MsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsYUFBQTtBQ0pKOztBRFFJO0VBQ0ksV0FBQTtFQUNBLHlCQUFBO0FDTFI7O0FEUUksNkJBQUE7QUFDQTtFQUNJLG9DQUFBLEVBQUEsY0FBQTtFQUNBLHVCQUFBO0FDTFI7O0FEUUk7RUFDSSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtBQ0xSOztBRFFJLHNCQUFBO0FBQ0E7RUFDSSxvQ0FBQSxFQUFBLDBCQUFBO0VBQ0EsWUFBQTtBQ0xSOztBRFFJO0VBQ0ksYUFBQTtFQUNBLGtCQUFBO0VBQ0Esc0JBQUE7QUNMUjs7QURRSTtFQUNJLG9DQUFBLEVBQUEsNEJBQUE7RUFDQSxpQkFBQTtFQUNBLFlBQUE7QUNMUjs7QURRSTtFQUVJLHNCQUFBO0VBQ0EsWUFBQTtBQ05SOztBRFNJLGtCQUFBO0FBQ0E7RUFDSSxxQkFBQTtBQ05SOztBRGFJO0VBQ0ksbUJBQUE7RUFDQSxZQUFBO0FDVlI7O0FEWU07RUFDRSx1QkFBQTtFQUNBLGdCQUFBO0FDVFI7O0FEWU87RUFDQyxtQkFBQTtFQUNBLFlBQUE7RUFDQSxnQkFBQTtFQUNBLE1BQUE7RUFDQSxhQUFBO0FDVFI7O0FEZU07RUFDRSxvQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7QUNaUjs7QURnQkk7RUFDSSxvQ0FBQTtBQ2JSOztBRGVJO0VBQ0ksb0NBQUE7QUNaUjs7QURjSTtFQUNJLFlBQUE7QUNYUjs7QURhSTtFQUNJLG9DQUFBO0VBQ0EsWUFBQTtFQUNBLFlBQUE7RUFDQSxrQkFBQTtBQ1ZSOztBRFlJO0VBQ0kscUJBQUE7QUNUUjs7QURZSTtFQUNJLG9DQUFBO0VBQ0EsdUJBQUE7QUNUUjs7QURjQTtFQUNJLGtCQUFBO0FDWEo7O0FEYUE7RUFDSTtJQUNJLGVBQUE7SUFDQSxhQUFBO0VDVk47RURZRTtJQUNJLFdBQUE7RUNWTjtBQUNGO0FEYUE7RUFDSSxvQ0FBQTtFQUNBLGdDQUFBO0FDWEo7O0FEZUE7RUFDSSx1QkFBQTtBQ1pKOztBRGNBO0VBQ1MsaUNBQUE7RUFDSiw2QkFBQTtBQ1hMIiwic291cmNlc0NvbnRlbnQiOlsiXHJcblxyXG4uZm9ybS1hZnRlcjo6YWZ0ZXIge1xyXG4gICAgY29udGVudDogXCIgKlwiOyBcclxuICAgIGNvbG9yOiByZWQ7XHJcbiAgICBmb250LXdlaWdodDogYm9sZDtcclxufVxyXG4uZm9ybS1sYWJlbHtcclxuICAgIGNvbG9yOiAjM0MzQzNDO1xyXG5mb250LXNpemU6IDE1LjE3cHg7XHJcbmZvbnQtZmFtaWx5OiBQb3BwaW5zO1xyXG5mb250LXdlaWdodDogNTAwO1xyXG53b3JkLXdyYXA6IGJyZWFrLXdvcmRcclxufVxyXG4vLyBsa2FkbmNsa2FkbmtuZFxyXG5cclxuXHJcbiAgLnByaW1hcnl7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcclxuICAgIHBvc2l0aW9uOiBzdGlja3k7XHJcbiAgfVxyXG5cclxuICAgdGgge1xyXG4gICAgLy8gYmFja2dyb3VuZDogIzE0MzM3NDtcclxuICAgIC8vIGNvbG9yOiB3aGl0ZTtcclxuICAgIGJvcmRlci1yYWRpdXM6IDA7XHJcbiAgICB0b3A6IDA7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gIH1cclxuXHJcblxyXG4gICAgLnRhYmxlIHtcclxuICAgICAgICB3aWR0aDogMTAwJTtcclxuICAgICAgICBib3JkZXItY29sbGFwc2U6IGNvbGxhcHNlO1xyXG4gICAgfVxyXG5cclxuICAgIC8qIFRhYmxlIEhlYWRlciAoRGFyayBCbHVlKSAqL1xyXG4gICAgLnRhYmxlIHRoZWFkIHRyIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7IC8qIERhcmsgQmx1ZSAqL1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG5cclxuICAgIC50YWJsZSB0aCB7XHJcbiAgICAgICAgcGFkZGluZzogMTBweDtcclxuICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICAgICAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcclxuICAgIH1cclxuXHJcbiAgICAvKiBOb3JtYWwgVGFibGUgUm93cyAqL1xyXG4gICAgLnRhYmxlIHRib2R5IHRyIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7IC8qIFNsaWdodGx5IGxpZ2h0ZXIgYmx1ZSAqL1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIH1cclxuXHJcbiAgICAudGFibGUgdGJvZHkgdGQge1xyXG4gICAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgICB9XHJcblxyXG4gICAgLnRhYmxlIHRib2R5IC5oaWdobGlnaHQtcm93IHRkIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzU0RjlFICFpbXBvcnRhbnQ7IC8qIERpZmZlcmVudCBzaGFkZSBvZiBibHVlICovXHJcbiAgICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgfVxyXG5cclxuICAgIC50YWJsZSB0Ym9keSBpbnB1dC5mb3JtLWNvbnRyb2wge1xyXG4gICAgICAgIC8vIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDsgXHJcbiAgICAgICAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcclxuICAgICAgICBjb2xvcjogYmxhY2s7XHJcbiAgICB9XHJcblxyXG4gICAgLyogRGVsZXRlIEJ1dHRvbiAqL1xyXG4gICAgLnRleHQtZGFuZ2VyIHtcclxuICAgICAgICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcblxyXG5cclxuXHJcblxyXG5cclxuICAgIHRke1xyXG4gICAgICAgIGJhY2tncm91bmQ6ICM4RkEwQzQ7XHJcbiAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICB9XHJcbiAgICAgIC5wcmltYXJ5e1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6IGJyb3duO1xyXG4gICAgICAgIHBvc2l0aW9uOiBzdGlja3k7XHJcbiAgICAgIH1cclxuICAgIFxyXG4gICAgICAgdGgge1xyXG4gICAgICAgIGJhY2tncm91bmQ6ICMxNDMzNzQ7XHJcbiAgICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICAgIGJvcmRlci1yYWRpdXM6IDA7XHJcbiAgICAgICAgdG9wOiAwO1xyXG4gICAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICAgIH1cclxuICAgIFxyXG4gICAgXHJcbiAgICAgICBcclxuICAgIFxyXG4gICAgICAudGFibGUgdGhlYWQgdHIge1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxuICAgICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICAgICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICB9XHJcbiAgICBcclxuICAgIFxyXG4gICAgLnRhYmxlIHRib2R5IHRyOm50aC1jaGlsZChvZGQpIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcbiAgICAudGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKGV2ZW4pIHtcclxuICAgICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XHJcbiAgICB9XHJcbiAgICAudGFibGUgdGJvZHkgdGQge1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIH1cclxuICAgIC50YWJsZSBpbnB1dC5mb3JtLWNvbnRyb2wge1xyXG4gICAgICAgIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcclxuICAgICAgICBib3JkZXI6IG5vbmU7XHJcbiAgICAgICAgY29sb3I6IGJsYWNrO1xyXG4gICAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgIH1cclxuICAgIC50ZXh0LWRhbmdlciB7XHJcbiAgICAgICAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xyXG4gICAgfVxyXG4gICAgXHJcbiAgICAuZG9uZSB7XHJcbiAgICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xyXG4gICAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xyXG4gICAgXHJcbn1cclxuXHJcblxyXG4uZm9ybS1jb250cm9sLCAuYnRuIHtcclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxufVxyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAgIC5jb250YWluZXIge1xyXG4gICAgICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgICAgICBwYWRkaW5nOiAxNXB4O1xyXG4gICAgfVxyXG4gICAgLmJ0biB7XHJcbiAgICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICB9XHJcbn1cclxuXHJcbi5idG4tcHJpbWFyeSB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbiAgICBib3JkZXItY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxufVxyXG5cclxuXHJcbi5zZWxlY3QyLWNvbnRhaW5lciAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZXtcclxuICAgIGhlaWdodDozNHB4ICFpbXBvcnRhbnQ7XHJcbn1cclxuLnNlbGVjdDItY29udGFpbmVyLS1kZWZhdWx0IC5zZWxlY3QyLXNlbGVjdGlvbi0tc2luZ2xle1xyXG4gICAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjICFpbXBvcnRhbnQ7IFxyXG4gICAgIGJvcmRlci1yYWRpdXM6IDBweCAhaW1wb3J0YW50OyBcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcbiIsIi5mb3JtLWFmdGVyOjphZnRlciB7XG4gIGNvbnRlbnQ6IFwiICpcIjtcbiAgY29sb3I6IHJlZDtcbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG59XG5cbi5mb3JtLWxhYmVsIHtcbiAgY29sb3I6ICMzQzNDM0M7XG4gIGZvbnQtc2l6ZTogMTUuMTdweDtcbiAgZm9udC1mYW1pbHk6IFBvcHBpbnM7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIHdvcmQtd3JhcDogYnJlYWstd29yZDtcbn1cblxuLnByaW1hcnkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcbiAgcG9zaXRpb246IHN0aWNreTtcbn1cblxudGgge1xuICBib3JkZXItcmFkaXVzOiAwO1xuICB0b3A6IDA7XG4gIHBhZGRpbmc6IDEwcHg7XG59XG5cbi50YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBib3JkZXItY29sbGFwc2U6IGNvbGxhcHNlO1xufVxuXG4vKiBUYWJsZSBIZWFkZXIgKERhcmsgQmx1ZSkgKi9cbi50YWJsZSB0aGVhZCB0ciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDsgLyogRGFyayBCbHVlICovXG4gIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xufVxuXG4udGFibGUgdGgge1xuICBwYWRkaW5nOiAxMHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG59XG5cbi8qIE5vcm1hbCBUYWJsZSBSb3dzICovXG4udGFibGUgdGJvZHkgdHIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7IC8qIFNsaWdodGx5IGxpZ2h0ZXIgYmx1ZSAqL1xuICBjb2xvcjogd2hpdGU7XG59XG5cbi50YWJsZSB0Ym9keSB0ZCB7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcbn1cblxuLnRhYmxlIHRib2R5IC5oaWdobGlnaHQtcm93IHRkIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzM1NEY5RSAhaW1wb3J0YW50OyAvKiBEaWZmZXJlbnQgc2hhZGUgb2YgYmx1ZSAqL1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4udGFibGUgdGJvZHkgaW5wdXQuZm9ybS1jb250cm9sIHtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcbiAgY29sb3I6IGJsYWNrO1xufVxuXG4vKiBEZWxldGUgQnV0dG9uICovXG4udGV4dC1kYW5nZXIge1xuICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XG59XG5cbnRkIHtcbiAgYmFja2dyb3VuZDogIzhGQTBDNDtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4ucHJpbWFyeSB7XG4gIGJhY2tncm91bmQtY29sb3I6IGJyb3duO1xuICBwb3NpdGlvbjogc3RpY2t5O1xufVxuXG50aCB7XG4gIGJhY2tncm91bmQ6ICMxNDMzNzQ7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgYm9yZGVyLXJhZGl1czogMDtcbiAgdG9wOiAwO1xuICBwYWRkaW5nOiAxMHB4O1xufVxuXG4udGFibGUgdGhlYWQgdHIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG5cbi50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQob2RkKSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMyQjQ3OEIgIWltcG9ydGFudDtcbn1cblxuLnRhYmxlIHRib2R5IHRyOm50aC1jaGlsZChldmVuKSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzQzU4OTggIWltcG9ydGFudDtcbn1cblxuLnRhYmxlIHRib2R5IHRkIHtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4udGFibGUgaW5wdXQuZm9ybS1jb250cm9sIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI0IwQzRERSAhaW1wb3J0YW50O1xuICBib3JkZXI6IG5vbmU7XG4gIGNvbG9yOiBibGFjaztcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4udGV4dC1kYW5nZXIge1xuICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XG59XG5cbi5kb25lIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbn1cblxuLmZvcm0tY29udHJvbCwgLmJ0biB7XG4gIGJvcmRlci1yYWRpdXM6IDVweDtcbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XG4gIC5jb250YWluZXIge1xuICAgIG1heC13aWR0aDogMTAwJTtcbiAgICBwYWRkaW5nOiAxNXB4O1xuICB9XG4gIC5idG4ge1xuICAgIHdpZHRoOiAxMDAlO1xuICB9XG59XG4uYnRuLXByaW1hcnkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XG4gIGJvcmRlci1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xufVxuXG4uc2VsZWN0Mi1jb250YWluZXIgLnNlbGVjdDItc2VsZWN0aW9uLS1zaW5nbGUge1xuICBoZWlnaHQ6IDM0cHggIWltcG9ydGFudDtcbn1cblxuLnNlbGVjdDItY29udGFpbmVyLS1kZWZhdWx0IC5zZWxlY3QyLXNlbGVjdGlvbi0tc2luZ2xlIHtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYyAhaW1wb3J0YW50O1xuICBib3JkZXItcmFkaXVzOiAwcHggIWltcG9ydGFudDtcbn0iXSwic291cmNlUm9vdCI6IiJ9 */"]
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
//# sourceMappingURL=src_app_empolyee_booking_booking_component_ts.js.map