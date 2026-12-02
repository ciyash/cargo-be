"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_pages_Admin_create-branch_create-branch_component_ts"],{

/***/ 77143:
/*!**********************************************************************!*\
  !*** ./src/app/pages/Admin/create-branch/create-branch.component.ts ***!
  \**********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateBranchComponent: () => (/* binding */ CreateBranchComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../USER/header/header.component */ 36986);
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/admin.service */ 95832);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! ngx-toastr */ 54285);












function CreateBranchComponent_option_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", branch_r5.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](branch_r5.cityName);
  }
}
function CreateBranchComponent_div_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " Invalid phone number (must be 10 digits starting from 6-9) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function CreateBranchComponent_div_56_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " Invalid phone number (must be 10 digits starting from 6-9) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function CreateBranchComponent_tr_122_Template(rf, ctx) {
  if (rf & 1) {
    const _r9 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "tr")(1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](13, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](19, "td")(20, "a", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function CreateBranchComponent_tr_122_Template_a_click_20_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9);
      const row_r6 = restoredCtx.$implicit;
      const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r8.onEdit(row_r6));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](21, "i", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](22, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function CreateBranchComponent_tr_122_Template_button_click_22_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r9);
      const row_r6 = restoredCtx.$implicit;
      const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r10.Delete(row_r6._id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](23, "i", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const row_r6 = ctx.$implicit;
    const i_r7 = ctx.index;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](i_r7 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row_r6.name, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row_r6.branchType, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row_r6.city, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row_r6.location, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row_r6.address, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row_r6.phone, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row_r6.alternateMobile, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row_r6.state, " ");
  }
}
function CreateBranchComponent_div_123_div_9_option_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", branch_r13.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](branch_r13.cityName);
  }
}
function CreateBranchComponent_div_123_div_9_Template(rf, ctx) {
  if (rf & 1) {
    const _r15 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div")(1, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, "Edit Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "form", 59)(4, "div", 4)(5, "div", 60)(6, "div", 61)(7, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8, "Name:");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](9, "input", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function CreateBranchComponent_div_123_div_9_Template_input_ngModelChange_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r14.repd.name = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "div", 61)(11, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12, "Branch Type:");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](13, "input", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function CreateBranchComponent_div_123_div_9_Template_input_ngModelChange_13_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r16.repd.branchType = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](14, "div", 61)(15, "label", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](16, "City");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "select", 14)(18, "option");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](20, CreateBranchComponent_div_123_div_9_option_20_Template, 2, 2, "option", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](21, "div", 61)(22, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](23, "Location:");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "input", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function CreateBranchComponent_div_123_div_9_Template_input_ngModelChange_24_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r17.repd.location = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](25, "div", 61)(26, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](27, "Address:");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](28, "input", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function CreateBranchComponent_div_123_div_9_Template_input_ngModelChange_28_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r18.repd.address = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](29, "div", 61)(30, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](31, "Phone:");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](32, "input", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function CreateBranchComponent_div_123_div_9_Template_input_ngModelChange_32_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r19.repd.phone = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](33, "div", 61)(34, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](35, "Pincode:");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](36, "input", 67);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function CreateBranchComponent_div_123_div_9_Template_input_ngModelChange_36_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r20.repd.pincode = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](37, "div", 61)(38, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](39, "State:");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](40, "select", 23)(41, "option");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](42);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](43, "option", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](44, "Andhra Pradesh");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](45, "option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](46, "Telangana");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](47, "option", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](48, "Karnataka");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](49, "option", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](50, "Tamilnadu");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](51, "option", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](52, "Maharastra");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](53, "option", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](54, "Kerala");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](55, "div", 61)(56, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](57, "Alternate Mobile:");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](58, "input", 68);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngModelChange", function CreateBranchComponent_div_123_div_9_Template_input_ngModelChange_58_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r21.repd.alternateMobile = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](59, "div", 69)(60, "button", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function CreateBranchComponent_div_123_div_9_Template_button_click_60_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r15);
      const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r22.edit(ctx_r22.repd._id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](61, "Update");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()()()();
  }
  if (rf & 2) {
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx_r11.form1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx_r11.repd.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx_r11.repd.branchType);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r11.repd.city, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r11.citydata);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx_r11.repd.location);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx_r11.repd.address);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx_r11.repd.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx_r11.repd.pincode);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", ctx_r11.repd.state, " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngModel", ctx_r11.repd.alternateMobile);
  }
}
function CreateBranchComponent_div_123_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 49)(1, "div", 50)(2, "div", 51)(3, "div", 52)(4, "h5", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](6, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "div", 55)(8, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](9, CreateBranchComponent_div_123_div_9_Template, 62, 11, "div", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](10, "div", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"]("Branch Edit (", ctx_r4.repd.name, ")");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx_r4.visible);
  }
}
class CreateBranchComponent {
  constructor(fb, api, router, bapi, activeroute, toast) {
    this.fb = fb;
    this.api = api;
    this.router = router;
    this.bapi = bapi;
    this.activeroute = activeroute;
    this.toast = toast;
    this.loading = true;
    this.errorsMessage = '';
    this.msg = '';
    this.visible = false;
    this.form = this.fb.group({
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      branchType: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      city: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      location: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      address: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      phone: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      pincode: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      state: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      country: ['India'],
      alternateMobile: ['']
    });
    this.form1 = this.fb.group({
      name: [''],
      branchType: [''],
      city: [''],
      location: [''],
      address: [''],
      phone: [''],
      pincode: [''],
      state: [''],
      country: ['India'],
      alternateMobile: ['']
    });
  }
  ngOnInit() {
    this.id = this.activeroute.snapshot.params['name'];
    this.bapi.GetBranch().subscribe(res => {
      this.data = res;
    });
    this.bapi.GetCities().subscribe(res => {
      this.citydata = res;
    });
  }
  onEdit(row) {
    this.visible = true; // Show the edi
    this.repd = row; // Store selected row data
    this.form1.patchValue({
      name: row.name,
      branchType: row.branchType,
      city: row.city,
      location: row.location,
      address: row.address,
      phone: row.phone,
      pincode: row.pincode,
      state: row.state,
      country: row.country || 'India',
      alternateMobile: row.alternateMobile
    });
  }
  getbranchemployees(id) {
    this.api.GetUnderBranchEmployees(id).subscribe(res => {
      this.ubdata = res;
    });
  }
  Add() {
    const payload = {
      name: this.form.value.name,
      branchType: this.form.value.branchType,
      city: this.form.value.city,
      location: this.form.value.location,
      address: this.form.value.address,
      phone: this.form.value.phone,
      pincode: this.form.value.pincode,
      state: this.form.value.state,
      country: this.form.value.country,
      alternateMobile: this.form.value.alternateMobile
    };
    this.api.createBranch(payload).subscribe({
      next: () => {
        this.toast.success("Branch created successfully", "Success");
        setTimeout(() => {
          this.router.navigateByUrl('/', {
            skipLocationChange: true
          }).then(() => {
            this.router.navigate(['/createbranch']);
          });
        }, 500);
      },
      error: error => {
        console.error('Create Branch failed:', error);
        // alert('Create Branch Failed. Please try again.');
        this.toast.error("Create Branch Failed. Please try again", "error");
      }
    });
  }
  edit(id) {
    if (this.form1.valid) {
      const val = {
        name: this.form1.value.name,
        branchType: this.form1.value.branchType,
        city: this.form1.value.city,
        location: this.form1.value.location,
        address: this.form1.value.address,
        phone: this.form1.value.phone,
        pincode: this.form1.value.pincode,
        state: this.form1.value.state,
        country: this.form1.value.country,
        alternateMobile: this.form1.value.alternateMobile
      };
      this.api.UpdateBranch(id, val).subscribe(a => {
        if (a?.data) {} else {
          this.msg = 'Branch Successfully Updated !!!';
          setTimeout(() => {
            this.router.navigateByUrl('/', {
              skipLocationChange: true
            }).then(() => {
              this.router.navigate(['/createbranch']);
            });
          }, 1000);
        }
      }, err => {
        this.errorsMessage = err.error.message;
      });
    }
    return false;
  }
  Delete(id) {
    this.api.DeleteBranch(id).subscribe(a => {
      if (a) {
        // this.messageService.add({ severity: 'success', summary: 'success', detail: 'Delete Branch Type Successfully' });
        setTimeout(() => {
          this.router.navigateByUrl('/', {
            skipLocationChange: true
          }).then(() => {
            this.router.navigate(['/createbranch']);
          });
        }, 1000);
      } else {
        // this.errorMessage = a.msg.message;
        this.msg = 'Branch Successfully Updated !!!';
      }
    }, () => {
      // this.messageService.add({ severity: 'error', summary: 'error', detail: 'Delete Branch Type Somthing wrong' });
    });
    return false;
  }
  static {
    this.ɵfac = function CreateBranchComponent_Factory(t) {
      return new (t || CreateBranchComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_2__.AdminService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_7__.ToastrService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: CreateBranchComponent,
      selectors: [["app-create-branch"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵStandaloneFeature"]],
      decls: 124,
      vars: 8,
      consts: [[1, "container"], [1, "branch-page-heading"], [1, "branch-eyebrow"], [1, "branch-create-form", 3, "formGroup", "ngSubmit"], [1, "container", "pb-3"], [1, "branch-section-heading"], [1, "row", "g-3"], [1, "col-lg-4", "col-md-6"], [1, "form-label", "form-after"], ["type", "text", "formControlName", "name", 1, "form-control", "form-select-sm"], ["formControlName", "branchType", 1, "form-select"], ["value", "", "selected", ""], ["value", "main"], ["value", "normal"], ["formControlName", "city", 1, "form-select"], [3, "value", 4, "ngFor", "ngForOf"], ["type", "text", "formControlName", "location", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "address", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "phone", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["class", "text-danger", 4, "ngIf"], [1, "form-label"], ["type", "text", "formControlName", "alternateMobile", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "pincode", 1, "form-control", "form-select-sm"], ["formControlName", "state", 1, "form-select", "form-select-sm"], ["value", "Andhra Pradesh"], ["value", "Telangana"], ["value", "Karnataka"], ["value", "Tamilnadu"], ["value", "Maharastra"], ["value", "Kerala"], [1, "branch-form-actions"], [1, "required-star"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], ["aria-hidden", "true", 1, "pi", "pi-plus"], [1, "container", "branch-list-panel"], [1, "branch-list-heading"], [1, "branch-count"], [1, "row"], [1, "table-responsive"], [1, "table", "table-striped", "table-bordered"], [1, "p-2"], [4, "ngFor", "ngForOf"], ["class", "modal fade", "id", "exampleModalToggle", "aria-hidden", "true", "aria-labelledby", "exampleModalToggleLabel", "tabindex", "-1", 4, "ngIf"], [3, "value"], [1, "text-danger"], ["data-bs-toggle", "modal", "href", "#exampleModalToggle", "title", "Edit branch", "aria-label", "Edit branch", 1, "branch-icon-action", 3, "click"], [1, "fa", "fa-edit"], ["type", "button", "title", "Delete branch", "aria-label", "Delete branch", 1, "branch-icon-action", "danger", 3, "click"], [1, "fa", "fa-trash"], ["id", "exampleModalToggle", "aria-hidden", "true", "aria-labelledby", "exampleModalToggleLabel", "tabindex", "-1", 1, "modal", "fade"], [1, "modal-dialog", "modal-dialog-centered", "modal-xl"], [1, "modal-content"], [1, "modal-header"], ["id", "exampleModalToggleLabel", 1, "modal-title"], ["type", "button", "data-bs-dismiss", "modal", "aria-label", "Close", 1, "btn-close"], [1, "modal-body"], [1, "branch-edit-panel"], [4, "ngIf"], [1, "modal-footer"], [3, "formGroup"], [1, "row", "pt-3"], [1, "col-md-3", "col-sm-12"], ["type", "text", "formControlName", "name", 1, "form-control", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "branchType", 1, "form-control", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "location", 1, "form-control", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "address", 1, "form-control", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "phone", "domesticPhone", "", 1, "form-control", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "pincode", 1, "form-control", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "alternateMobile", "domesticPhone", "", 1, "form-control", 3, "ngModel", "ngModelChange"], [1, "col-md-3", "col-sm-12", "mt-4"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn", "btn-success", 3, "click"]],
      template: function CreateBranchComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "div", 0)(2, "header", 1)(3, "div")(4, "span", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](5, "COMPANY SETUP");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](6, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](7, "Branches");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](8, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](9, "Create and manage your company branch locations.");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "form", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("ngSubmit", function CreateBranchComponent_Template_form_ngSubmit_10_listener() {
            return ctx.form.valid && ctx.Add();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](11, "div", 4)(12, "div", 5)(13, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](14, "Create branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](16, "Add the location and contact details for a new branch.");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](17, "div", 6)(18, "div", 7)(19, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](20, "Branch Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](21, "input", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](22, "div", 7)(23, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](24, "Branch Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](25, "select", 10)(26, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](27, "Select branch type");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](28, "option", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](29, "Main");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](30, "option", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](31, "Normal");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](32, "div", 7)(33, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](34, "City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](35, "select", 14)(36, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](37, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](38, CreateBranchComponent_option_38_Template, 2, 2, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](39, "div", 7)(40, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](41, "Location");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](42, "input", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](43, "div", 7)(44, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](45, "Address");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](46, "input", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](47, "div", 7)(48, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](49, "Phone");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](50, "input", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](51, CreateBranchComponent_div_51_Template, 2, 0, "div", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](52, "div", 7)(53, "label", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](54, "Alternate Phone");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](55, "input", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](56, CreateBranchComponent_div_56_Template, 2, 0, "div", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](57, "div", 7)(58, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](59, "Pin Code");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](60, "input", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](61, "div", 7)(62, "label", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](63, "State");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](64, "select", 23)(65, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](66, " Select State ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](67, "option", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](68, "Andhra Pradesh");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](69, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](70, "Telangana");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](71, "option", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](72, "Karnataka");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](73, "option", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](74, "Tamilnadu");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](75, "option", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](76, "Maharastra");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](77, "option", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](78, "Kerala");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](79, "div", 30)(80, "span")(81, "span", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](82, "*");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](83, " Required fields");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](84, "button", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](85, "i", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](86, " Create branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](87, "div", 34)(88, "div", 35)(89, "div")(90, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](91, "Manage branches ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](92, "span", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](93);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](94, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](95, "View your locations and update branch details.");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](96, "div", 37)(97, "div", 38)(98, "table", 39)(99, "thead", 40)(100, "tr")(101, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](102, "S.no");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](103, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](104, "Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](105, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](106, "Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](107, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](108, "City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](109, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](110, "Location");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](111, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](112, "Address");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](113, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](114, "Phone");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](115, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](116, "Alternate phone");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](117, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](118, "State");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](119, "th");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](120, "Action");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](121, "tbody");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](122, CreateBranchComponent_tr_122_Template, 24, 9, "tr", 41);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](123, CreateBranchComponent_div_123_Template, 11, 2, "div", 42);
        }
        if (rf & 2) {
          let tmp_2_0;
          let tmp_3_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.citydata);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_2_0 = ctx.form.get("phone")) == null ? null : tmp_2_0.invalid) && ((tmp_2_0 = ctx.form.get("phone")) == null ? null : tmp_2_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_3_0 = ctx.form.get("alternateMobile")) == null ? null : tmp_3_0.invalid) && ((tmp_3_0 = ctx.form.get("alternateMobile")) == null ? null : tmp_3_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", !ctx.form.valid);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"]((ctx.data == null ? null : ctx.data.length) || 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](29);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.data);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.repd);
        }
      },
      dependencies: [_shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_1__.DomesticPhoneDirective, _angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  color: #314638;\n}\n\n.branch-page-heading[_ngcontent-%COMP%] {\n  margin: 22px 0 18px;\n}\n\n.branch-eyebrow[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 600;\n  letter-spacing: 1.3px;\n  color: #728374;\n}\n\n.branch-page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n  font-size: 25px;\n  margin: 6px 0;\n}\n\n.branch-page-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .branch-section-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .branch-list-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  line-height: 1.5;\n  color: #6e7c72;\n  margin: 5px 0 0;\n}\n\n.branch-create-form[_ngcontent-%COMP%]    > .container[_ngcontent-%COMP%], .branch-list-panel[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #dde6df;\n  border-radius: 9px;\n  padding: 22px;\n}\n\n.branch-section-heading[_ngcontent-%COMP%], .branch-list-heading[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n\nh2[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 600;\n  margin: 0;\n  color: #304b39;\n}\n\n.branch-list-panel[_ngcontent-%COMP%] {\n  margin-top: 22px;\n  margin-bottom: 24px;\n}\n\n.branch-list-panel[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%] {\n  margin: 0;\n}\n\n.branch-list-panel[_ngcontent-%COMP%]   .table-responsive[_ngcontent-%COMP%] {\n  padding: 0;\n}\n\nlabel[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: #44594a;\n  margin-bottom: 6px;\n}\n\n.form-control[_ngcontent-%COMP%], .form-select[_ngcontent-%COMP%] {\n  min-height: 39px;\n  border-color: #d8e2db;\n  border-radius: 6px;\n  font-size: 13px;\n  color: #344a3c;\n}\n\n.form-control[_ngcontent-%COMP%]:focus, .form-select[_ngcontent-%COMP%]:focus {\n  border-color: #7b9d83;\n  box-shadow: 0 0 0 3px #eaf1ec;\n}\n\n.branch-form-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 12px;\n  margin-top: 22px;\n  padding-top: 16px;\n  border-top: 1px solid #e8ede9;\n}\n\n.branch-form-actions[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #78857b;\n}\n\n.required-star[_ngcontent-%COMP%], .form-after[_ngcontent-%COMP%]::after {\n  color: #ae504b;\n}\n\n.form-after[_ngcontent-%COMP%]::after {\n  content: \" *\";\n}\n\n.btn-primary[_ngcontent-%COMP%] {\n  background: #355d46;\n  border-color: #355d46;\n  border-radius: 6px;\n  padding: 9px 15px;\n  font-size: 13px;\n}\n\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: #294c38;\n}\n\n.branch-count[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 3px 9px;\n  margin-left: 5px;\n  border-radius: 15px;\n  background: #eaf2ec;\n  color: #4d6a54;\n  font-size: 12px;\n  vertical-align: middle;\n}\n\ntable[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n  font: 13px system-ui;\n  margin: 0;\n}\n\nthead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f4f7f4;\n  color: #647369;\n  font-size: 12px;\n  font-weight: 600;\n  white-space: nowrap;\n}\n\nthead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%], tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 12px;\n  text-align: left;\n  vertical-align: middle;\n  border-color: #e5ebe6;\n}\n\ntbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f7faf7;\n}\n\ntbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%]:last-child {\n  white-space: nowrap;\n}\n\n.branch-icon-action[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  width: 32px;\n  height: 32px;\n  margin-right: 5px;\n  border: 1px solid #d6e2d9;\n  border-radius: 5px;\n  color: #42674b;\n  background: #f4f8f5;\n  text-decoration: none;\n  cursor: pointer;\n}\n\n.branch-icon-action[_ngcontent-%COMP%]:hover {\n  background: #e7f0e9;\n}\n\n.branch-icon-action.danger[_ngcontent-%COMP%] {\n  color: #a95850;\n  background: #fff8f6;\n  border-color: #ecdcd8;\n}\n\n.branch-icon-action[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #355d46;\n  outline-offset: 2px;\n}\n\n.branch-edit-panel[_ngcontent-%COMP%] {\n  padding: 8px;\n}\n\n.modal-header[_ngcontent-%COMP%] {\n  border-color: #e4ebe5;\n}\n\n.modal-title[_ngcontent-%COMP%] {\n  font-size: 17px;\n  color: #35523e;\n}\n\n.modal-body[_ngcontent-%COMP%] {\n  padding: 20px;\n}\n\n@media (max-width: 650px) {\n  .branch-create-form[_ngcontent-%COMP%]    > .container[_ngcontent-%COMP%], .branch-list-panel[_ngcontent-%COMP%] {\n    padding: 16px;\n  }\n  .branch-list-panel[_ngcontent-%COMP%] {\n    width: calc(100% - 24px);\n  }\n  .branch-form-actions[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .branch-form-actions[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .modal-body[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .branch-page-heading[_ngcontent-%COMP%]   h1[_ngcontent-%COMP%] {\n    font-size: 22px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvQWRtaW4vY3JlYXRlLWJyYW5jaC9jcmVhdGUtYnJhbmNoLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQU0sY0FBQTtFQUFjLGNBQUE7QUFHcEI7O0FBSGtDO0VBQXFCLG1CQUFBO0FBT3ZEOztBQVAwRTtFQUFnQixlQUFBO0VBQWUsZ0JBQUE7RUFBZ0IscUJBQUE7RUFBcUIsY0FBQTtBQWM5STs7QUFkNEo7RUFBd0IsZUFBQTtFQUFlLGFBQUE7QUFtQm5NOztBQW5CZ047RUFBd0UsZUFBQTtFQUFlLGdCQUFBO0VBQWdCLGNBQUE7RUFBYyxlQUFBO0FBMEJyVTs7QUExQm9WO0VBQWtELGdCQUFBO0VBQWdCLHlCQUFBO0VBQXlCLGtCQUFBO0VBQWtCLGFBQUE7QUFpQ2pjOztBQWpDOGM7RUFBNkMsbUJBQUE7QUFxQzNmOztBQXJDOGdCO0VBQUcsZUFBQTtFQUFlLGdCQUFBO0VBQWdCLFNBQUE7RUFBUyxjQUFBO0FBNEN6akI7O0FBNUN1a0I7RUFBbUIsZ0JBQUE7RUFBZ0IsbUJBQUE7QUFpRDFtQjs7QUFqRDZuQjtFQUF3QixTQUFBO0FBcURycEI7O0FBckQ4cEI7RUFBcUMsVUFBQTtBQXlEbnNCOztBQXpENnNCO0VBQU0sZUFBQTtFQUFlLGdCQUFBO0VBQWdCLGNBQUE7RUFBYyxrQkFBQTtBQWdFaHdCOztBQWhFa3hCO0VBQTJCLGdCQUFBO0VBQWdCLHFCQUFBO0VBQXFCLGtCQUFBO0VBQWtCLGVBQUE7RUFBZSxjQUFBO0FBd0VuM0I7O0FBeEVpNEI7RUFBdUMscUJBQUE7RUFBcUIsNkJBQUE7QUE2RTc3Qjs7QUE3RTA5QjtFQUFxQixhQUFBO0VBQWEsbUJBQUE7RUFBbUIsOEJBQUE7RUFBOEIsU0FBQTtFQUFTLGdCQUFBO0VBQWdCLGlCQUFBO0VBQWlCLDZCQUFBO0FBdUZ2bEM7O0FBdkZvbkM7RUFBMEIsZUFBQTtFQUFlLGNBQUE7QUE0RjdwQzs7QUE1RjJxQztFQUFrQyxjQUFBO0FBZ0c3c0M7O0FBaEcydEM7RUFBbUIsYUFBQTtBQW9HOXVDOztBQXBHMnZDO0VBQWEsbUJBQUE7RUFBbUIscUJBQUE7RUFBcUIsa0JBQUE7RUFBa0IsaUJBQUE7RUFBaUIsZUFBQTtBQTRHbjFDOztBQTVHazJDO0VBQW1CLG1CQUFBO0FBZ0hyM0M7O0FBaEh3NEM7RUFBYyxxQkFBQTtFQUFxQixnQkFBQTtFQUFnQixnQkFBQTtFQUFnQixtQkFBQTtFQUFtQixtQkFBQTtFQUFtQixjQUFBO0VBQWMsZUFBQTtFQUFlLHNCQUFBO0FBMkg5Z0Q7O0FBM0hvaUQ7RUFBTSxXQUFBO0VBQVcseUJBQUE7RUFBeUIsb0JBQUE7RUFBb0IsU0FBQTtBQWtJbG1EOztBQWxJMm1EO0VBQVMsbUJBQUE7RUFBbUIsY0FBQTtFQUFjLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixtQkFBQTtBQTBJcHJEOztBQTFJdXNEO0VBQWtCLGFBQUE7RUFBYSxnQkFBQTtFQUFnQixzQkFBQTtFQUFzQixxQkFBQTtBQWlKNXdEOztBQWpKaXlEO0VBQWUsbUJBQUE7QUFxSmh6RDs7QUFySm0wRDtFQUFvQixtQkFBQTtBQXlKdjFEOztBQXpKMDJEO0VBQW9CLG9CQUFBO0VBQW9CLG1CQUFBO0VBQW1CLHVCQUFBO0VBQXVCLFdBQUE7RUFBVyxZQUFBO0VBQVksaUJBQUE7RUFBaUIseUJBQUE7RUFBeUIsa0JBQUE7RUFBa0IsY0FBQTtFQUFjLG1CQUFBO0VBQW1CLHFCQUFBO0VBQXFCLGVBQUE7QUF3S3JrRTs7QUF4S29sRTtFQUEwQixtQkFBQTtBQTRLOW1FOztBQTVLaW9FO0VBQTJCLGNBQUE7RUFBYyxtQkFBQTtFQUFtQixxQkFBQTtBQWtMN3JFOztBQWxMa3RFO0VBQWtDLDBCQUFBO0VBQTBCLG1CQUFBO0FBdUw5d0U7O0FBdkxpeUU7RUFBbUIsWUFBQTtBQTJMcHpFOztBQTNMZzBFO0VBQWMscUJBQUE7QUErTDkwRTs7QUEvTG0yRTtFQUFhLGVBQUE7RUFBZSxjQUFBO0FBb00vM0U7O0FBcE02NEU7RUFBWSxhQUFBO0FBd016NUU7O0FBeE1zNkU7RUFBd0I7SUFBa0QsYUFBQTtFQTZNOStFO0VBN00yL0U7SUFBbUIsd0JBQUE7RUFnTjlnRjtFQWhOc2lGO0lBQXFCLHVCQUFBO0lBQXVCLHNCQUFBO0VBb05sbEY7RUFwTndtRjtJQUE0QixXQUFBO0VBdU5wb0Y7RUF2TitvRjtJQUFZLGFBQUE7RUEwTjNwRjtFQTFOd3FGO0lBQXdCLGVBQUE7RUE2TmhzRjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3R7ZGlzcGxheTpibG9jaztjb2xvcjojMzE0NjM4fS5icmFuY2gtcGFnZS1oZWFkaW5ne21hcmdpbjoyMnB4IDAgMThweH0uYnJhbmNoLWV5ZWJyb3d7Zm9udC1zaXplOjEwcHg7Zm9udC13ZWlnaHQ6NjAwO2xldHRlci1zcGFjaW5nOjEuM3B4O2NvbG9yOiM3MjgzNzR9LmJyYW5jaC1wYWdlLWhlYWRpbmcgaDF7Zm9udC1zaXplOjI1cHg7bWFyZ2luOjZweCAwfS5icmFuY2gtcGFnZS1oZWFkaW5nIHAsLmJyYW5jaC1zZWN0aW9uLWhlYWRpbmcgcCwuYnJhbmNoLWxpc3QtaGVhZGluZyBwe2ZvbnQtc2l6ZToxM3B4O2xpbmUtaGVpZ2h0OjEuNTtjb2xvcjojNmU3YzcyO21hcmdpbjo1cHggMCAwfS5icmFuY2gtY3JlYXRlLWZvcm0+LmNvbnRhaW5lciwuYnJhbmNoLWxpc3QtcGFuZWx7YmFja2dyb3VuZDojZmZmO2JvcmRlcjoxcHggc29saWQgI2RkZTZkZjtib3JkZXItcmFkaXVzOjlweDtwYWRkaW5nOjIycHh9LmJyYW5jaC1zZWN0aW9uLWhlYWRpbmcsLmJyYW5jaC1saXN0LWhlYWRpbmd7bWFyZ2luLWJvdHRvbToyMHB4fWgye2ZvbnQtc2l6ZToxOHB4O2ZvbnQtd2VpZ2h0OjYwMDttYXJnaW46MDtjb2xvcjojMzA0YjM5fS5icmFuY2gtbGlzdC1wYW5lbHttYXJnaW4tdG9wOjIycHg7bWFyZ2luLWJvdHRvbToyNHB4fS5icmFuY2gtbGlzdC1wYW5lbD4ucm93e21hcmdpbjowfS5icmFuY2gtbGlzdC1wYW5lbCAudGFibGUtcmVzcG9uc2l2ZXtwYWRkaW5nOjB9bGFiZWx7Zm9udC1zaXplOjEzcHg7Zm9udC13ZWlnaHQ6NTAwO2NvbG9yOiM0NDU5NGE7bWFyZ2luLWJvdHRvbTo2cHh9LmZvcm0tY29udHJvbCwuZm9ybS1zZWxlY3R7bWluLWhlaWdodDozOXB4O2JvcmRlci1jb2xvcjojZDhlMmRiO2JvcmRlci1yYWRpdXM6NnB4O2ZvbnQtc2l6ZToxM3B4O2NvbG9yOiMzNDRhM2N9LmZvcm0tY29udHJvbDpmb2N1cywuZm9ybS1zZWxlY3Q6Zm9jdXN7Ym9yZGVyLWNvbG9yOiM3YjlkODM7Ym94LXNoYWRvdzowIDAgMCAzcHggI2VhZjFlY30uYnJhbmNoLWZvcm0tYWN0aW9uc3tkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuO2dhcDoxMnB4O21hcmdpbi10b3A6MjJweDtwYWRkaW5nLXRvcDoxNnB4O2JvcmRlci10b3A6MXB4IHNvbGlkICNlOGVkZTl9LmJyYW5jaC1mb3JtLWFjdGlvbnM+c3Bhbntmb250LXNpemU6MTJweDtjb2xvcjojNzg4NTdifS5yZXF1aXJlZC1zdGFyLC5mb3JtLWFmdGVyOjphZnRlcntjb2xvcjojYWU1MDRifS5mb3JtLWFmdGVyOjphZnRlcntjb250ZW50OicgKid9LmJ0bi1wcmltYXJ5e2JhY2tncm91bmQ6IzM1NWQ0Njtib3JkZXItY29sb3I6IzM1NWQ0Njtib3JkZXItcmFkaXVzOjZweDtwYWRkaW5nOjlweCAxNXB4O2ZvbnQtc2l6ZToxM3B4fS5idG4tcHJpbWFyeTpob3ZlcntiYWNrZ3JvdW5kOiMyOTRjMzh9LmJyYW5jaC1jb3VudHtkaXNwbGF5OmlubGluZS1ibG9jaztwYWRkaW5nOjNweCA5cHg7bWFyZ2luLWxlZnQ6NXB4O2JvcmRlci1yYWRpdXM6MTVweDtiYWNrZ3JvdW5kOiNlYWYyZWM7Y29sb3I6IzRkNmE1NDtmb250LXNpemU6MTJweDt2ZXJ0aWNhbC1hbGlnbjptaWRkbGV9dGFibGV7d2lkdGg6MTAwJTtib3JkZXItY29sbGFwc2U6Y29sbGFwc2U7Zm9udDoxM3B4IHN5c3RlbS11aTttYXJnaW46MH10aGVhZCB0aHtiYWNrZ3JvdW5kOiNmNGY3ZjQ7Y29sb3I6IzY0NzM2OTtmb250LXNpemU6MTJweDtmb250LXdlaWdodDo2MDA7d2hpdGUtc3BhY2U6bm93cmFwfXRoZWFkIHRoLHRib2R5IHRke3BhZGRpbmc6MTJweDt0ZXh0LWFsaWduOmxlZnQ7dmVydGljYWwtYWxpZ246bWlkZGxlO2JvcmRlci1jb2xvcjojZTVlYmU2fXRib2R5IHRyOmhvdmVye2JhY2tncm91bmQ6I2Y3ZmFmN310Ym9keSB0ZDpsYXN0LWNoaWxke3doaXRlLXNwYWNlOm5vd3JhcH0uYnJhbmNoLWljb24tYWN0aW9ue2Rpc3BsYXk6aW5saW5lLWZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2p1c3RpZnktY29udGVudDpjZW50ZXI7d2lkdGg6MzJweDtoZWlnaHQ6MzJweDttYXJnaW4tcmlnaHQ6NXB4O2JvcmRlcjoxcHggc29saWQgI2Q2ZTJkOTtib3JkZXItcmFkaXVzOjVweDtjb2xvcjojNDI2NzRiO2JhY2tncm91bmQ6I2Y0ZjhmNTt0ZXh0LWRlY29yYXRpb246bm9uZTtjdXJzb3I6cG9pbnRlcn0uYnJhbmNoLWljb24tYWN0aW9uOmhvdmVye2JhY2tncm91bmQ6I2U3ZjBlOX0uYnJhbmNoLWljb24tYWN0aW9uLmRhbmdlcntjb2xvcjojYTk1ODUwO2JhY2tncm91bmQ6I2ZmZjhmNjtib3JkZXItY29sb3I6I2VjZGNkOH0uYnJhbmNoLWljb24tYWN0aW9uOmZvY3VzLXZpc2libGV7b3V0bGluZToycHggc29saWQgIzM1NWQ0NjtvdXRsaW5lLW9mZnNldDoycHh9LmJyYW5jaC1lZGl0LXBhbmVse3BhZGRpbmc6OHB4fS5tb2RhbC1oZWFkZXJ7Ym9yZGVyLWNvbG9yOiNlNGViZTV9Lm1vZGFsLXRpdGxle2ZvbnQtc2l6ZToxN3B4O2NvbG9yOiMzNTUyM2V9Lm1vZGFsLWJvZHl7cGFkZGluZzoyMHB4fUBtZWRpYShtYXgtd2lkdGg6NjUwcHgpey5icmFuY2gtY3JlYXRlLWZvcm0+LmNvbnRhaW5lciwuYnJhbmNoLWxpc3QtcGFuZWx7cGFkZGluZzoxNnB4fS5icmFuY2gtbGlzdC1wYW5lbHt3aWR0aDpjYWxjKDEwMCUgLSAyNHB4KX0uYnJhbmNoLWZvcm0tYWN0aW9uc3thbGlnbi1pdGVtczpmbGV4LXN0YXJ0O2ZsZXgtZGlyZWN0aW9uOmNvbHVtbn0uYnJhbmNoLWZvcm0tYWN0aW9ucyBidXR0b257d2lkdGg6MTAwJX0ubW9kYWwtYm9keXtwYWRkaW5nOjEycHh9LmJyYW5jaC1wYWdlLWhlYWRpbmcgaDF7Zm9udC1zaXplOjIycHh9fSJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ }),

/***/ 29622:
/*!****************************************************!*\
  !*** ./src/app/shared/domestic-phone.directive.ts ***!
  \****************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DomesticPhoneDirective: () => (/* binding */ DomesticPhoneDirective)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/forms */ 34456);



class DomesticPhoneDirective {
  get domestic() {
    return this.domesticPhone !== false && this.domesticPhone !== 'false';
  }
  constructor(element) {
    this.element = element;
    this.domesticPhone = true;
    this.phoneInputActive = true;
    this.changed = () => {};
    this.input = () => {
      const element = this.element.nativeElement;
      if (this.phoneInputActive && this.domestic) element.value = element.value.replace(/\D/g, '').slice(0, 10);
    };
    // Capture before Angular's value accessor so pasted text and form values agree.
    element.nativeElement.addEventListener('input', this.input, true);
  }
  ngOnChanges() {
    if (!this.phoneInputActive) {
      this.changed();
      return;
    }
    const element = this.element.nativeElement;
    element.type = 'tel';
    element.inputMode = this.domestic ? 'numeric' : 'tel';
    element.maxLength = this.domestic ? 10 : 16;
    this.changed();
  }
  validate(control) {
    if (!this.phoneInputActive || !this.domestic || control.value === null || control.value === undefined || control.value === '') return null;
    return /^\d{10}$/.test(String(control.value)) ? null : {
      domesticPhone: {
        requiredDigits: 10
      }
    };
  }
  registerOnValidatorChange(fn) {
    this.changed = fn;
  }
  ngOnDestroy() {
    this.element.nativeElement.removeEventListener('input', this.input, true);
  }
  static {
    this.ɵfac = function DomesticPhoneDirective_Factory(t) {
      return new (t || DomesticPhoneDirective)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_0__.ElementRef));
    };
  }
  static {
    this.ɵdir = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineDirective"]({
      type: DomesticPhoneDirective,
      selectors: [["input", "domesticPhone", ""]],
      inputs: {
        domesticPhone: "domesticPhone",
        phoneInputActive: "phoneInputActive"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵProvidersFeature"]([{
        provide: _angular_forms__WEBPACK_IMPORTED_MODULE_1__.NG_VALIDATORS,
        useExisting: (0,_angular_core__WEBPACK_IMPORTED_MODULE_0__.forwardRef)(() => DomesticPhoneDirective),
        multi: true
      }]), _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵNgOnChangesFeature"]]
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=src_app_pages_Admin_create-branch_create-branch_component_ts.js.map