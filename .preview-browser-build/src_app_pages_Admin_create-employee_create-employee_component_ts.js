"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_pages_Admin_create-employee_create-employee_component_ts"],{

/***/ 24639:
/*!**************************************************************************!*\
  !*** ./src/app/pages/Admin/create-employee/create-employee.component.ts ***!
  \**************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CreateEmployeeComponent: () => (/* binding */ CreateEmployeeComponent)
/* harmony export */ });
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _service_branch_options__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../service/branch-options */ 78779);
/* harmony import */ var _service_roles__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../service/roles */ 8435);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../../USER/header/header.component */ 36986);
/* harmony import */ var primeng_dialog__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! primeng/dialog */ 16280);
/* harmony import */ var primeng_toast__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! primeng/toast */ 61225);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/admin.service */ 95832);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ngx-toastr */ 54285);



















function CreateEmployeeComponent_ng_container_11_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", city_r10);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](city_r10);
  }
}
function CreateEmployeeComponent_ng_container_11_div_8_small_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, "Set up one main branch in this city first.");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
}
function CreateEmployeeComponent_ng_container_11_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 4)(1, "label", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Main branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "input", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](4, CreateEmployeeComponent_ng_container_11_div_8_small_4_Template, 2, 0, "small", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    let tmp_0_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", ((tmp_0_0 = ctx_r8.mainBranch(ctx_r8.form)) == null ? null : tmp_0_0.name) || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r8.form.value.branchCity && !ctx_r8.mainBranch(ctx_r8.form));
  }
}
function CreateEmployeeComponent_ng_container_11_div_9_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", branch_r13._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](branch_r13.name);
  }
}
function CreateEmployeeComponent_ng_container_11_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 4)(1, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Assigned branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "select", 34)(4, "option", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5, "Select branch in this city");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, CreateEmployeeComponent_ng_container_11_div_9_option_6_Template, 2, 2, "option", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r9.accountBranches(ctx_r9.form))("ngForTrackBy", ctx_r9.branchTrack);
  }
}
function CreateEmployeeComponent_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 4)(2, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3, "City");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "select", 28)(5, "option", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6, "Select city first");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](7, CreateEmployeeComponent_ng_container_11_option_7_Template, 2, 2, "option", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](8, CreateEmployeeComponent_ng_container_11_div_8_Template, 5, 2, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](9, CreateEmployeeComponent_ng_container_11_div_9_Template, 7, 2, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r0.cityChoices);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r0.form.value.role === "admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r0.form.value.role === "staff");
  }
}
function CreateEmployeeComponent_div_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, " Invalid phone number (must be 10 digits starting from 6-9) ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
}
function CreateEmployeeComponent_option_41_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const role_r14 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", role_r14.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](role_r14.label);
  }
}
function CreateEmployeeComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 37)(1, "p", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Staff can use bookings, loading, unloading, delivery, Credit Accounts and reports in their assigned branch. Admin creation and company setup are restricted.");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
}
function CreateEmployeeComponent_div_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](1, "img", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](2, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3, "Please Wait ....");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
}
function CreateEmployeeComponent_table_52_ng_container_25_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "tr")(2, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](10, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](14, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](20, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function CreateEmployeeComponent_table_52_ng_container_25_Template_button_click_20_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r19);
      const i_r17 = restoredCtx.index;
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r18.togglePassword(i_r17));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](21, "i", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](22, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](24, "td", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function CreateEmployeeComponent_table_52_ng_container_25_Template_td_click_24_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r19);
      const row_r16 = restoredCtx.$implicit;
      const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r20.showDialog(row_r16));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](25, "i", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const row_r16 = ctx.$implicit;
    const i_r17 = ctx.index;
    const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](i_r17 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r16.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r16.companyId == null ? null : row_r16.companyId.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r16.phone);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r16.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r16.location);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r15.roleLabel(row_r16.role));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r16.username);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", row_r16.showPassword ? row_r16.password : "******", " ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngClass", row_r16.showPassword ? "fa-eye-slash" : "fa-eye");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"]((row_r16.branchId == null ? null : row_r16.branchId.name) || "N/A");
  }
}
function CreateEmployeeComponent_table_52_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "table", 42)(1, "thead", 43)(2, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3, "S.no");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5, "Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](7, "CompanyName");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](9, "Phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](11, "Email");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](13, "Location");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](14, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](15, "Role");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](17, "Username");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](19, "Password");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](20, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](21, "Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](22, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](23, "Action");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](24, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](25, CreateEmployeeComponent_table_52_ng_container_25_Template, 26, 11, "ng-container", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r5.edata);
  }
}
function CreateEmployeeComponent_div_54_ng_container_10_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r27 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", city_r27);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](city_r27);
  }
}
function CreateEmployeeComponent_div_54_ng_container_10_div_8_small_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1, "Set up one main branch in this city first.");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
}
function CreateEmployeeComponent_div_54_ng_container_10_div_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 4)(1, "label", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Main branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "input", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](4, CreateEmployeeComponent_div_54_ng_container_10_div_8_small_4_Template, 2, 0, "small", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
    let tmp_0_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", ((tmp_0_0 = ctx_r25.mainBranch(ctx_r25.form1)) == null ? null : tmp_0_0.name) || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r25.form1.value.branchCity && !ctx_r25.mainBranch(ctx_r25.form1));
  }
}
function CreateEmployeeComponent_div_54_ng_container_10_div_9_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r30 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", branch_r30._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](branch_r30.name);
  }
}
function CreateEmployeeComponent_div_54_ng_container_10_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 4)(1, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Assigned branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "select", 34)(4, "option", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](5, "Select branch in this city");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, CreateEmployeeComponent_div_54_ng_container_10_div_9_option_6_Template, 2, 2, "option", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r26.accountBranches(ctx_r26.form1))("ngForTrackBy", ctx_r26.branchTrack);
  }
}
function CreateEmployeeComponent_div_54_ng_container_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "div", 4)(2, "label", 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3, "City");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "select", 28)(5, "option", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6, "Select city first");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](7, CreateEmployeeComponent_div_54_ng_container_10_option_7_Template, 2, 2, "option", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](8, CreateEmployeeComponent_div_54_ng_container_10_div_8_Template, 5, 2, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](9, CreateEmployeeComponent_div_54_ng_container_10_div_9_Template, 7, 2, "div", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r21.cityChoices);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r21.form1.value.role === "admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r21.form1.value.role === "staff");
  }
}
function CreateEmployeeComponent_div_54_option_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const role_r31 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", role_r31.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](role_r31.label);
  }
}
function CreateEmployeeComponent_div_54_div_41_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 37)(1, "p", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Staff can use bookings, loading, unloading, delivery, Credit Accounts and reports in their assigned branch. Admin creation and company setup are restricted.");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
}
function CreateEmployeeComponent_div_54_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 49)(1, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "form", 1)(4, "div", 2)(5, "div", 3)(6, "div", 4)(7, "label", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8, "Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "input", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function CreateEmployeeComponent_div_54_Template_input_ngModelChange_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r32.repd.name = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](10, CreateEmployeeComponent_div_54_ng_container_10_Template, 10, 3, "ng-container", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](11, "div", 4)(12, "label", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](13, "Username");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](14, "input", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function CreateEmployeeComponent_div_54_Template_input_ngModelChange_14_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r34.repd.username = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](15, "div", 4)(16, "label", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](17, "Password");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "input", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function CreateEmployeeComponent_div_54_Template_input_ngModelChange_18_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r35.repd.password = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](19, "div", 4)(20, "label", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](21, "Location");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](22, "input", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function CreateEmployeeComponent_div_54_Template_input_ngModelChange_22_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r36 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r36.repd.location = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](23, "div", 4)(24, "label", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](25, "Email");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](26, "input", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function CreateEmployeeComponent_div_54_Template_input_ngModelChange_26_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r37 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r37.repd.email = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](27, "div", 4)(28, "label", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](29, "Documents");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](30, "input", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("ngModelChange", function CreateEmployeeComponent_div_54_Template_input_ngModelChange_30_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r38.repd.documents = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](31, "div", 4)(32, "label", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](33, "Role");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](34, "select", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](35, CreateEmployeeComponent_div_54_option_35_Template, 2, 2, "option", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](36, "div", 17)(37, "div", 18)(38, "div", 19)(39, "button", 58);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function CreateEmployeeComponent_div_54_Template_button_click_39_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r39.edit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](40, "Submit");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](41, CreateEmployeeComponent_div_54_div_41_Template, 3, 0, "div", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](ctx_r6.repd.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx_r6.form1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r6.repd.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r6.form1.value.role !== "company_admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r6.repd.username);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r6.repd.password);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r6.repd.location);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r6.repd.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngModel", ctx_r6.repd.documents);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r6.roleOptions);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r6.form1.value.role === "staff");
  }
}
const _c0 = function () {
  return {
    width: "100vw"
  };
};
class CreateEmployeeComponent {
  get cityChoices() {
    return (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_1__.citiesForBranches)(this.branchdata || []);
  }
  accountBranches(form) {
    return (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_1__.branchesForCity)(this.branchdata || [], form.value.branchCity);
  }
  mainBranch(form) {
    return (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_1__.mainBranchForCity)(this.branchdata || [], form.value.branchCity);
  }
  syncCityAdminBranch(form) {
    if (form.value.role === 'admin') form.patchValue({
      branchId: this.mainBranch(form)?._id || ''
    });
  }
  setPermission(form, key, event) {
    const values = form.get('permissions')?.value || [];
    form.get('permissions')?.setValue(event.target.checked ? [...new Set([...values, key])] : values.filter(p => p !== key));
  }
  constructor(fb, api, router, bapi, toastr) {
    this.fb = fb;
    this.api = api;
    this.router = router;
    this.bapi = bapi;
    this.toastr = toastr;
    this.branchTrack = (_, b) => b._id;
    this.roleOptions = _service_roles__WEBPACK_IMPORTED_MODULE_2__.ROLE_OPTIONS;
    this.workPermissions = _service_roles__WEBPACK_IMPORTED_MODULE_2__.WORK_PERMISSIONS;
    this.roleLabel = _service_roles__WEBPACK_IMPORTED_MODULE_2__.roleLabel;
    this.loading = true;
    this.visible = false;
    this.form = this.fb.group({
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      username: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      branchCity: [''],
      branchId: [''],
      location: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      password: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      phone: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      email: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      documents: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      role: ['staff', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      permissions: [['bookings']]
      // companyName:['', Validators.required],
    });

    this.form1 = this.fb.group({
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      username: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      branchCity: [''],
      branchId: [''],
      location: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      password: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      phone: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      email: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      documents: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      role: ['staff', _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      permissions: [['bookings']],
      companyName: ['']
    });
  }
  ngOnInit() {
    for (const form of [this.form, this.form1]) {
      const updateBranch = role => {
        for (const key of ['branchCity', 'branchId']) {
          const control = form.get(key);
          control?.setValidators(role === 'company_admin' ? [] : [_angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required]);
          control?.updateValueAndValidity({
            emitEvent: false
          });
        }
        if (role === 'company_admin') form.patchValue({
          branchCity: '',
          branchId: ''
        });else this.syncCityAdminBranch(form);
      };
      form.get('branchCity')?.valueChanges.subscribe(() => {
        form.patchValue({
          branchId: ''
        });
        this.syncCityAdminBranch(form);
      });
      updateBranch(form.value.role);
      form.get('role')?.valueChanges.subscribe(updateBranch);
    }
    this.branchData();
    this.api.GetEmployees().subscribe(res => {
      this.edata = res.map(employee => {
        employee.showPassword = false; // Initialize show/hide
        return employee;
      });
      this.loading = false;
    });
  }
  showDialog(row) {
    this.visible = true;
    this.repd = row;
    this.form1.patchValue({
      name: row.name,
      username: row.username,
      branchCity: (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_1__.cityForBranch)(this.branchdata || [], row.branchId?._id),
      branchId: row.branchId?._id || '',
      location: row.location,
      password: row.password,
      phone: row.phone,
      email: row.email,
      documents: Array.isArray(row.documents) ? row.documents.join(', ') : row.documents,
      role: (0,_service_roles__WEBPACK_IMPORTED_MODULE_2__.normalizeRole)(row.role),
      permissions: (0,_service_roles__WEBPACK_IMPORTED_MODULE_2__.permissionsFor)(row),
      companyName: row.companyId?.name || ''
    });
    this.syncCityAdminBranch(this.form1);
  }
  togglePassword(index) {
    this.edata[index].showPassword = !this.edata[index].showPassword;
  }
  branchData() {
    this.bapi.getData('branch').subscribe({
      next: response => {
        this.branchdata = response;
        this.syncCityAdminBranch(this.form);
        this.syncCityAdminBranch(this.form1);
      },
      error: error => {
        console.error('Error fetching branch data:', error);
      }
    });
  }
  Add() {
    const payload = {
      name: this.form.value.name,
      username: this.form.value.username,
      branchCity: this.form.value.branchCity,
      branchId: this.form.value.role === 'company_admin' ? null : this.form.value.branchId,
      location: this.form.value.location,
      password: this.form.value.password,
      phone: this.form.value.phone,
      email: this.form.value.email,
      documents: this.form.value.documents,
      role: this.form.value.role,
      permissions: this.form.value.role === 'staff' ? this.form.value.permissions : undefined
      // companyName:this.form.value.companyName
    };

    this.api.createEmployee(payload).subscribe({
      next: () => {
        this.toastr.success('Staff account created', 'Success');
        // this.messageService.add({ severity: 'success', summary: 'success', detail: 'Create Employee successfully' });
        setTimeout(() => {
          this.router.navigateByUrl('/', {
            skipLocationChange: true
          }).then(() => {
            this.router.navigate(['/createemployee']);
          });
        }, 500);
      },
      error: error => {
        console.error('Create Employee failed:', error);
        alert('Create Employee Failed. Please try again.');
      }
    });
  }
  // edit(id:any) {
  //   const payload = {
  //     name: this.form.value.name,
  //     username: this.form.value.username,
  //     branchId: this.form.value.branchId,
  //     location: this.form.value.location,
  //     password: this.form.value.password,
  //     phone: this.form.value.phone,
  //     email: this.form.value.email,
  //     documents: this.form.value.documents,
  //     role: this.form.value.role,
  //     companyName:this.form1.value.companyName
  //   };
  //   console.log('Final Payload:', payload);
  //   this.api.UpdateEmployee(id,payload).subscribe({
  //     next: (response: any) => {
  //       console.log('Parcel loaded successfully:', response);
  //       this.toastr.success('Staff account created', 'Success');
  //       // this.messageService.add({ severity: 'success', summary: 'success', detail: 'Create Employee successfully' });
  //       setTimeout(() => {
  //        this.router.navigateByUrl('/', { skipLocationChange: true }).then(() => {
  //          this.router.navigate(['/createemployee']);
  //        });
  //      }, 500);
  //     },
  //     error: (error: any) => {
  //       console.error('Create Employee failed:', error);
  //       alert('Create Employee Failed. Please try again.');
  //     },
  //   });
  // }
  edit() {
    const payload = {
      id: this.repd._id,
      name: this.form1.value.name,
      username: this.form1.value.username,
      branchCity: this.form1.value.branchCity,
      branchId: this.form1.value.role === 'company_admin' ? null : this.form1.value.branchId,
      location: this.form1.value.location,
      password: this.form1.value.password,
      phone: this.form1.value.phone,
      email: this.form1.value.email,
      documents: this.form1.value.documents,
      role: this.form1.value.role,
      permissions: this.form1.value.role === 'staff' ? this.form1.value.permissions : undefined,
      companyName: this.form1.value.companyName
    };
    this.api.UpdateEmployee(payload).subscribe({
      next: () => {
        this.toastr.success('Employee updated successfully', 'Success');
        setTimeout(() => {
          this.router.navigateByUrl('/', {
            skipLocationChange: true
          }).then(() => {
            this.router.navigate(['/createemployee']);
          });
        }, 500);
      },
      error: error => {
        console.error('Update Employee failed:', error);
        alert('Update Employee Failed. Please try again.');
      }
    });
  }
  static {
    this.ɵfac = function CreateEmployeeComponent_Factory(t) {
      return new (t || CreateEmployeeComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_4__.AdminService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_8__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_5__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_9__.ToastrService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
      type: CreateEmployeeComponent,
      selectors: [["app-create-employee"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵStandaloneFeature"]],
      decls: 55,
      vars: 16,
      consts: [[1, "text-center", 2, "color", "#3C3C3C", "font-size", "20px", "font-family", "Poppins", "font-weight", "500", "text-decoration", "underline", "word-wrap", "break-word"], [3, "formGroup"], [1, "container", "pb-3"], [1, "row", "pt-3"], [1, "col-md-3", "col-sm-12"], [1, "form-label", "form-after"], ["type", "text", "formControlName", "name", 1, "form-control", "form-select-sm"], [4, "ngIf"], ["type", "text", "formControlName", "username", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "password", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "location", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "phone", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["class", "text-danger", 4, "ngIf"], ["type", "text", "formControlName", "email", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "documents", 1, "form-control", "form-select-sm"], ["formControlName", "role", 1, "form-select", "form-select-sm"], [3, "value", 4, "ngFor", "ngForOf"], [1, "container"], [1, "row"], [1, "col-md-3", "d-flex", "align-items-end"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 2, "width", "10rem", 3, "disabled", "click"], ["class", "col-12", 4, "ngIf"], [1, "container", "mt-5", "mb-2"], [1, "table-responsive"], ["class", "text-center", 4, "ngIf"], ["class", "table table-striped table-bordered", 4, "ngIf"], ["header", "", 2, "background-color", "aliceblue", 3, "visible", "modal", "draggable", "resizable", "visibleChange"], ["class", "card m-5 p-5", 4, "ngIf"], ["formControlName", "branchCity", 1, "form-select", "form-select-sm"], ["value", ""], ["class", "col-md-3 col-sm-12", 4, "ngIf"], [3, "value"], ["for", "form-main-branch", 1, "form-label"], ["id", "form-main-branch", "placeholder", "Select a city", "readonly", "", 1, "form-control", 3, "value"], ["formControlName", "branchId", 1, "form-select", "form-select-sm"], [3, "value", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "text-danger"], [1, "col-12"], [1, "text-muted", "small"], [1, "text-center"], ["src", "assets/loading.gif", "alt", "", 2, "height", "40px"], [1, "text-danger", "text-center"], [1, "table", "table-striped", "table-bordered"], [1, "p-2"], [4, "ngFor", "ngForOf"], ["type", "button", 1, "btn", "btn-sm", 3, "click"], [1, "fa", 3, "ngClass"], [3, "click"], [1, "fa", "fa-edit"], [1, "card", "m-5", "p-5"], [1, "text-primary"], [1, "form-label"], ["type", "text", "formControlName", "name", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "username", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "password", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "location", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "email", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "documents", 1, "form-control", "form-select-sm", 3, "ngModel", "ngModelChange"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 2, "width", "10rem", 3, "click"], ["for", "form1-main-branch", 1, "form-label"], ["id", "form1-main-branch", "placeholder", "Select a city", "readonly", "", 1, "form-control", 3, "value"]],
      template: function CreateEmployeeComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "h4", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Create account");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](3, "p-toast");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](4, "form", 1)(5, "div", 2)(6, "div", 3)(7, "div", 4)(8, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](9, "Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](10, "input", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](11, CreateEmployeeComponent_ng_container_11_Template, 10, 3, "ng-container", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "div", 4)(13, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](14, "Username");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](15, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](16, "div", 4)(17, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](18, "Password");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](19, "input", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](20, "div", 4)(21, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](22, "Location");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](23, "input", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](24, "div", 4)(25, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](26, "Phone");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](27, "input", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](28, CreateEmployeeComponent_div_28_Template, 2, 0, "div", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](29, "div", 4)(30, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](31, "Email");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](32, "input", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](33, "div", 4)(34, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](35, "Documents");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](36, "input", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](37, "div", 4)(38, "label", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](39, "Role");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](40, "select", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](41, CreateEmployeeComponent_option_41_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](42, "div", 17)(43, "div", 18)(44, "div", 19)(45, "button", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function CreateEmployeeComponent_Template_button_click_45_listener() {
            return ctx.Add();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](46, "Submit");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](47, CreateEmployeeComponent_div_47_Template, 3, 0, "div", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](48, "div", 22)(49, "div", 18)(50, "div", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](51, CreateEmployeeComponent_div_51_Template, 4, 0, "div", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](52, CreateEmployeeComponent_table_52_Template, 26, 1, "table", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](53, "p-dialog", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("visibleChange", function CreateEmployeeComponent_Template_p_dialog_visibleChange_53_listener($event) {
            return ctx.visible = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](54, CreateEmployeeComponent_div_54_Template, 42, 11, "div", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          let tmp_2_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.form.value.role !== "company_admin");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](17);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ((tmp_2_0 = ctx.form.get("phone")) == null ? null : tmp_2_0.invalid) && ((tmp_2_0 = ctx.form.get("phone")) == null ? null : tmp_2_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx.roleOptions);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", !ctx.form.valid);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.form.value.role === "staff");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.loading);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", !ctx.loading);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵstyleMap"](_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpureFunction0"](15, _c0));
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("visible", ctx.visible)("modal", true)("draggable", false)("resizable", false);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.repd);
        }
      },
      dependencies: [_shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_0__.DomesticPhoneDirective, _angular_common__WEBPACK_IMPORTED_MODULE_10__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgClass, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_8__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_3__.HeaderComponent, primeng_dialog__WEBPACK_IMPORTED_MODULE_11__.DialogModule, primeng_dialog__WEBPACK_IMPORTED_MODULE_11__.Dialog, primeng_toast__WEBPACK_IMPORTED_MODULE_12__.ToastModule, primeng_toast__WEBPACK_IMPORTED_MODULE_12__.Toast],
      styles: ["table[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  width: 100%;\n  font-family: \"Arial\", sans-serif;\n  font-size: 14px;\n  background-color: #ffffff;\n}\n\nthead[_ngcontent-%COMP%] {\n  background-color: #195590;\n  color: white;\n}\n\nthead[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 12px;\n  text-align: center;\n  border: 1px solid #ddd;\n}\n\ntbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ddd;\n}\n\ntbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #f9f9f9;\n}\n\ntbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background-color: #f1f1f1;\n}\n\n.fa-edit[_ngcontent-%COMP%] {\n  cursor: pointer;\n  color: #007bff;\n  transition: color 0.3s ease-in-out;\n}\n\n.fa-edit[_ngcontent-%COMP%]:hover {\n  color: #0056b3;\n}\n\n.form-after[_ngcontent-%COMP%]::after {\n  content: \" *\";\n  color: red;\n  font-weight: bold;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvcGFnZXMvQWRtaW4vY3JlYXRlLWVtcGxveWVlL2NyZWF0ZS1lbXBsb3llZS5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHlCQUFBO0VBQ0EsV0FBQTtFQUNBLGdDQUFBO0VBQ0EsZUFBQTtFQUNBLHlCQUFBO0FBQ0o7O0FBRUE7RUFDSSx5QkFBQTtFQUNBLFlBQUE7QUFDSjs7QUFFQTtFQUNJLGFBQUE7RUFDQSxrQkFBQTtFQUNBLHNCQUFBO0FBQ0o7O0FBRUE7RUFDSSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtBQUNKOztBQUVBO0VBQ0kseUJBQUE7QUFDSjs7QUFFQTtFQUNJLHlCQUFBO0FBQ0o7O0FBRUE7RUFDSSxlQUFBO0VBQ0EsY0FBQTtFQUNBLGtDQUFBO0FBQ0o7O0FBRUE7RUFDSSxjQUFBO0FBQ0o7O0FBQ0E7RUFDSSxhQUFBO0VBQ0EsVUFBQTtFQUNBLGlCQUFBO0FBRUoiLCJzb3VyY2VzQ29udGVudCI6WyJ0YWJsZSB7XHJcbiAgICBib3JkZXItY29sbGFwc2U6IGNvbGxhcHNlO1xyXG4gICAgd2lkdGg6IDEwMCU7XHJcbiAgICBmb250LWZhbWlseTogJ0FyaWFsJywgc2Fucy1zZXJpZjtcclxuICAgIGZvbnQtc2l6ZTogMTRweDtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmZmZmZmY7XHJcbn1cclxuXHJcbnRoZWFkIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICMxOTU1OTA7XHJcbiAgICBjb2xvcjogd2hpdGU7XHJcbn1cclxuXHJcbnRoZWFkIHRoIHtcclxuICAgIHBhZGRpbmc6IDEycHg7XHJcbiAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICBib3JkZXI6IDFweCBzb2xpZCAjZGRkO1xyXG59XHJcblxyXG50Ym9keSB0ZCB7XHJcbiAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgI2RkZDtcclxufVxyXG5cclxudGJvZHkgdHI6bnRoLWNoaWxkKGV2ZW4pIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmOWY5Zjk7XHJcbn1cclxuXHJcbnRib2R5IHRyOmhvdmVyIHtcclxuICAgIGJhY2tncm91bmQtY29sb3I6ICNmMWYxZjE7XHJcbn1cclxuXHJcbi5mYS1lZGl0IHtcclxuICAgIGN1cnNvcjogcG9pbnRlcjtcclxuICAgIGNvbG9yOiAjMDA3YmZmO1xyXG4gICAgdHJhbnNpdGlvbjogY29sb3IgMC4zcyBlYXNlLWluLW91dDtcclxufVxyXG5cclxuLmZhLWVkaXQ6aG92ZXIge1xyXG4gICAgY29sb3I6ICMwMDU2YjM7XHJcbn1cclxuLmZvcm0tYWZ0ZXI6OmFmdGVyIHtcclxuICAgIGNvbnRlbnQ6IFwiICpcIjsgXHJcbiAgICBjb2xvcjogcmVkO1xyXG4gICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbn0iXSwic291cmNlUm9vdCI6IiJ9 */"]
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
//# sourceMappingURL=src_app_pages_Admin_create-employee_create-employee_component_ts.js.map