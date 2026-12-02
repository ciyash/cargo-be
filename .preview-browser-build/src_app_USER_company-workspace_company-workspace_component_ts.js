"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_USER_company-workspace_company-workspace_component_ts"],{

/***/ 86362:
/*!***********************************************************************!*\
  !*** ./src/app/USER/company-workspace/company-workspace.component.ts ***!
  \***********************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompanyWorkspaceComponent: () => (/* binding */ CompanyWorkspaceComponent)
/* harmony export */ });
/* harmony import */ var D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _service_branch_options__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../service/branch-options */ 78779);
/* harmony import */ var _service_roles__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../service/roles */ 8435);
/* harmony import */ var _header_header_component__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../header/header.component */ 36986);
/* harmony import */ var _shared_company_logo_company_logo_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../../shared/company-logo/company-logo.component */ 14812);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_token_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/service/token.service */ 37074);
/* harmony import */ var _logistics_logistics_api_service__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! ../../logistics/logistics-api.service */ 4193);


















function CompanyWorkspaceComponent_a_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "a", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r11 = ctx.$implicit;
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("active", ctx_r0.section === item_r11.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("fragment", item_r11.id);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](item_r11.label);
  }
}
function CompanyWorkspaceComponent_p_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r1.message);
  }
}
function CompanyWorkspaceComponent_section_18_p_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r12.courierWalletAlertError);
  }
}
function CompanyWorkspaceComponent_section_18_ul_4_li_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "li");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](3, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const alert_r15 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate4"](" ", alert_r15.branchName, " \u00B7 ", alert_r15.attemptedBy, " \u00B7 ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](2, 4, alert_r15.attemptedAt, "medium"), ". Booking blocked because the Delhivery wallet balance could not be verified for freight of ", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](3, 7, alert_r15.requiredPaise / 100, "INR"), ". ");
  }
}
function CompanyWorkspaceComponent_section_18_ul_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "ul");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](1, CompanyWorkspaceComponent_section_18_ul_4_li_1_Template, 4, 10, "li", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r13.courierWalletAlerts);
  }
}
function CompanyWorkspaceComponent_section_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 20)(1, "h2", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Delhivery wallet alerts");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](3, CompanyWorkspaceComponent_section_18_p_3_Template, 2, 1, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](4, CompanyWorkspaceComponent_section_18_ul_4_Template, 2, 1, "ul", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.courierWalletAlertError);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r2.courierWalletAlerts.length);
  }
}
function CompanyWorkspaceComponent_section_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 25)(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Set up your company");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Complete these steps, then let your Company Admin sign in for daily operations.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "ol", 26)(6, "li")(7, "div")(8, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9, "Company logo");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](11, "Set the company identity shown on your portal.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "a", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, "Set logo \u00E2\u2020\u2019");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "li")(15, "div")(16, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](17, "Subscription & payments");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](19, "Manage your monthly subscription and payment history.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](20, "a", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](21, "View subscription \u00E2\u2020\u2019");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "li")(23, "div")(24, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](25, "Add company cities");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](27, "Create cities before adding branches.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](28, "a", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](29, "Manage cities");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "li")(31, "div")(32, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](33, "Create your branches");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](34, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](35, "Add own branches or franchises before assigning branch accounts.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](36, "a", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](37, "Manage branches \u00E2\u2020\u2019");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](38, "li")(39, "div")(40, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](41, "Create a Company Admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](42, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](43, "Your Company Admin handles daily bookings and operations. City Admin and Staff accounts can be assigned to branches.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](44, "a", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](45, "Create admin \u00E2\u2020\u2019");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](46, "div", 32)(47, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](48, "Ready for daily work?");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](49, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](50, "Use the separate Admin / Staff login with the account created here.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](51, "a", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](52, "Open Admin / Staff login");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
}
function CompanyWorkspaceComponent_section_20_p_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r16.brandingError);
  }
}
function CompanyWorkspaceComponent_section_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 34)(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Company logo");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](3, "app-company-logo", 3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "label", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Logo letters (optional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "input", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("input", function CompanyWorkspaceComponent_section_20_Template_input_input_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r18);
      const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r17.setLogoText($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "Use two letters or leave blank for company initials.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "button", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_20_Template_button_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r18);
      const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r19.saveLogoText());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](11, CompanyWorkspaceComponent_section_20_p_11_Template, 2, 1, "p", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", ctx_r4.companyName)("letters", ctx_r4.logoText);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", ctx_r4.logoText);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r4.brandingSaving);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r4.brandingSaving ? "Saving..." : "Save logo");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r4.brandingError);
  }
}
function CompanyWorkspaceComponent_ng_container_21_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r20.paymentError);
  }
}
function CompanyWorkspaceComponent_ng_container_21_ng_container_7_span_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "span")(1, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Access until");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](5, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](5, 1, ctx_r26.billing.validUntil, "mediumDate"));
  }
}
function CompanyWorkspaceComponent_ng_container_21_ng_container_7_h3_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](2, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const amount_r31 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](2, 1, amount_r31 / 100, "INR"), " / 30 days");
  }
}
function CompanyWorkspaceComponent_ng_container_21_ng_container_7_p_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "The monthly price has not been configured.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_21_ng_container_7_p_11_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Razorpay checkout is unavailable.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_21_ng_container_7_p_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Razorpay test mode");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_21_ng_container_7_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 45)(2, "span")(3, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Subscription status");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](7, "titlecase");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](8, CompanyWorkspaceComponent_ng_container_21_ng_container_7_span_8_Template, 6, 4, "span", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](9, CompanyWorkspaceComponent_ng_container_21_ng_container_7_h3_9_Template, 3, 4, "h3", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](10, CompanyWorkspaceComponent_ng_container_21_ng_container_7_p_10_Template, 2, 0, "p", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](11, CompanyWorkspaceComponent_ng_container_21_ng_container_7_p_11_Template, 2, 0, "p", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](12, CompanyWorkspaceComponent_ng_container_21_ng_container_7_p_12_Template, 2, 0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](13, "div", 47)(14, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_ng_container_21_ng_container_7_Template_button_click_14_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r33);
      const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r32.purchase());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_ng_container_21_ng_container_7_Template_button_click_16_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r33);
      const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r34.loadBilling());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](17, "Refresh payment status");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind1"](7, 9, ctx_r21.billing.status));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r21.billing.canBook);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r21.billing.plan == null ? null : ctx_r21.billing.plan.amount);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !(ctx_r21.billing.plan == null ? null : ctx_r21.billing.plan.amount));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", (ctx_r21.billing.plan == null ? null : ctx_r21.billing.plan.amount) && !ctx_r21.billing.checkoutConfigured);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r21.billing.checkoutConfigured && ctx_r21.billing.testMode);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r21.paying || !ctx_r21.billing.checkoutConfigured);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r21.paying ? "Please wait\u2026" : "Pay for 30 days");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r21.paying);
  }
}
function CompanyWorkspaceComponent_ng_container_21_ng_template_8_Template(rf, ctx) {
  if (rf & 1) {
    const _r36 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Loading subscription\u00E2\u20AC\u00A6");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "button", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_ng_container_21_ng_template_8_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r36);
      const ctx_r35 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r35.loadBilling());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Retry");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_21_p_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "No payments recorded yet.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_21_div_14_tr_14_button_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r42 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_ng_container_21_div_14_tr_14_button_12_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r42);
      const payment_r38 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
      const ctx_r40 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r40.reconcile(payment_r38.orderId));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Check payment");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r39 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r39.paying);
  }
}
function CompanyWorkspaceComponent_ng_container_21_div_14_tr_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "tr")(1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](3, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](8, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](12, CompanyWorkspaceComponent_ng_container_21_div_14_tr_14_button_12_Template, 2, 1, "button", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const payment_r38 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](3, 5, payment_r38.createdAt, "mediumDate"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](payment_r38.purpose === "service" ? "Courier enablement" : payment_r38.purpose === "subscription" ? "Monthly subscription" : "Booking pack");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](8, 8, payment_r38.amount / 100, payment_r38.currency));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](payment_r38.status === "paid" ? "Paid" : "Pending verification");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", payment_r38.status !== "paid");
  }
}
function CompanyWorkspaceComponent_ng_container_21_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 51)(1, "table", 52)(2, "thead")(3, "tr")(4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, "Purpose");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9, "Amount");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](11, "Status");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](13, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](14, CompanyWorkspaceComponent_ng_container_21_div_14_tr_14_Template, 13, 11, "tr", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r25.payments);
  }
}
function CompanyWorkspaceComponent_ng_container_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "section", 25)(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Monthly subscription");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "15-day free trial from registration. Unlimited bookings during the trial and each paid period. Renew manually every 30 days.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](6, CompanyWorkspaceComponent_ng_container_21_p_6_Template, 2, 1, "p", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](7, CompanyWorkspaceComponent_ng_container_21_ng_container_7_Template, 18, 11, "ng-container", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](8, CompanyWorkspaceComponent_ng_container_21_ng_template_8_Template, 4, 0, "ng-template", null, 42, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "section", 25)(11, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](12, "Payment history");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](13, CompanyWorkspaceComponent_ng_container_21_p_13_Template, 2, 0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](14, CompanyWorkspaceComponent_ng_container_21_div_14_Template, 15, 1, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](9);
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r5.paymentError);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r5.billing)("ngIfElse", _r22);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx_r5.payments.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r5.payments.length);
  }
}
function CompanyWorkspaceComponent_section_22_p_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Loading daily accounts\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_section_22_p_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r44 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r44.accountsError);
  }
}
function CompanyWorkspaceComponent_section_22_ng_container_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 67)(2, "div", 68)(3, "div", 69)(4, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Income collected");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "strong", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](8, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "div", 68)(10, "div", 69)(11, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](12, "Recorded expenses");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](13, "strong", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](15, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "div", 68)(17, "div", 69)(18, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](20, "strong", 70);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](22, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](23, "dl", 71)(24, "dt", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](25, "Prepaid booking receipts");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "dd", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](27);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](28, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](29, "dt", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](30, "To Pay collected on delivery");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](31, "dd", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](33, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](34, "dt", 72);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](35, "Cancelled prepaid receipts");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](36, "dd", 73);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](37);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](38, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const report_r48 = ctx.ngIf;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](8, 9, report_r48.income, "INR"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](15, 12, report_r48.expenses, "INR"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](report_r48.operatingResult < 0 ? "Daily loss" : "Daily profit");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("text-danger", report_r48.operatingResult < 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](22, 15, report_r48.operatingResult, "INR"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](28, 18, report_r48.receipts, "INR"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](33, 21, report_r48.delivery, "INR"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](38, 24, report_r48.reversals, "INR"));
  }
}
function CompanyWorkspaceComponent_section_22_p_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Create a branch before recording an expense.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_section_22_form_19_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r51 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", branch_r51._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"]("", branch_r51.name, " \u00B7 ", branch_r51.city, "");
  }
}
function CompanyWorkspaceComponent_section_22_form_19_p_36_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 94);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r50 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r50.expenseError);
  }
}
function CompanyWorkspaceComponent_section_22_form_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r53 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "form", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngSubmit", function CompanyWorkspaceComponent_section_22_form_19_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r53);
      const ctx_r52 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r52.saveCompanyExpense());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 75)(2, "label", 76);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "select", 77)(5, "option", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6, "Select branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](7, CompanyWorkspaceComponent_section_22_form_19_option_7_Template, 2, 3, "option", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "div", 75)(9, "label", 80);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10, "Expense category");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](11, "input", 81);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "div", 68)(13, "label", 82);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, "Amount (INR)");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](15, "input", 83);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "div", 68)(17, "label", 84);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](18, "Paid through");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "select", 85)(20, "option");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](21, "Cash");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "option");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](23, "UPI");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "option");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](25, "Bank transfer");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](26, "option");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](27, "Card");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](28, "div", 68)(29, "label", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](30, "Invoice / reference");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](31, "input", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](32, "div", 88)(33, "label", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](34, "Notes");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](35, "textarea", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](36, CompanyWorkspaceComponent_section_22_form_19_p_36_Template, 2, 1, "p", 91);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](37, "div", 88)(38, "button", 92);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](39);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroup", ctx_r47.expenseForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r47.branches);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](29);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r47.expenseError);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r47.expenseForm.invalid || ctx_r47.accountsLoading || ctx_r47.expenseSaving || !ctx_r47.accountsDate);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r47.expenseSaving ? "Saving\u2026" : "Save expense");
  }
}
function CompanyWorkspaceComponent_section_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r55 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 55)(1, "h2", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Company Accounts");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Daily cash-based operating result across all company branches (India time).");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "div", 57)(6, "div", 58)(7, "label", 59);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "Report date");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "input", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngModelChange", function CompanyWorkspaceComponent_section_22_Template_input_ngModelChange_9_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r55);
      const ctx_r54 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r54.accountsDate = $event);
    })("change", function CompanyWorkspaceComponent_section_22_Template_input_change_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r55);
      const ctx_r56 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r56.loadCompanyAccounts());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "div", 61)(11, "button", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_22_Template_button_click_11_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r55);
      const ctx_r57 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r57.loadCompanyAccounts());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](12, "Refresh");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](13, CompanyWorkspaceComponent_section_22_p_13_Template, 2, 0, "p", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](14, CompanyWorkspaceComponent_section_22_p_14_Template, 2, 1, "p", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](15, CompanyWorkspaceComponent_section_22_ng_container_15_Template, 39, 27, "ng-container", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "h3", 64);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](17, "Record an expense");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](18, CompanyWorkspaceComponent_section_22_p_18_Template, 2, 0, "p", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](19, CompanyWorkspaceComponent_section_22_form_19_Template, 40, 5, "form", 65);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngModel", ctx_r6.accountsDate)("disabled", ctx_r6.accountsLoading || ctx_r6.expenseSaving);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r6.accountsLoading || ctx_r6.expenseSaving || !ctx_r6.accountsDate);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r6.accountsLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r6.accountsError);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r6.dailyAccounts);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx_r6.branches.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r6.branches.length);
  }
}
function CompanyWorkspaceComponent_section_23_p_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Changes update this city's linked branches. Existing shipments keep their booked addresses.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_section_23_p_6_Template(rf, ctx) {
  if (rf & 1) {
    const _r67 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "button", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_23_p_6_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r67);
      const ctx_r66 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r66.loadCities());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Reload cities");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r59 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"]("", ctx_r59.cityError, " ");
  }
}
function CompanyWorkspaceComponent_section_23_select_15_option_3_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r68 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", ctx_r68.cityForm.value.state);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"]("", ctx_r68.cityForm.value.state, " (saved value)");
  }
}
function CompanyWorkspaceComponent_section_23_select_15_option_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const state_r70 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", state_r70);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](state_r70);
  }
}
function CompanyWorkspaceComponent_section_23_select_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "select", 108)(1, "option", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Select state / Union Territory");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](3, CompanyWorkspaceComponent_section_23_select_15_option_3_Template, 2, 2, "option", 109);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](4, CompanyWorkspaceComponent_section_23_select_15_option_4_Template, 2, 2, "option", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r60 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r60.hasLegacyState);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r60.indianStates);
  }
}
function CompanyWorkspaceComponent_section_23_input_16_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "input", 110);
  }
}
function CompanyWorkspaceComponent_section_23_button_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r72 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "button", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_23_button_24_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r72);
      const ctx_r71 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r71.cancelCityEdit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Cancel edit");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r62 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r62.citySaving);
  }
}
function CompanyWorkspaceComponent_section_23_p_27_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Loading cities...");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_section_23_p_28_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "No cities yet. Add your first city above.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_section_23_div_29_tr_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r76 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "tr")(1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "td")(8, "button", 112);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_23_div_29_tr_12_Template_button_click_8_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r76);
      const city_r74 = restoredCtx.$implicit;
      const ctx_r75 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r75.editCity(city_r74));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnamespaceSVG"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "svg", 113);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](10, "path", 114)(11, "path", 115);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnamespaceHTML"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "button", 116);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_23_div_29_tr_12_Template_button_click_12_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r76);
      const city_r74 = restoredCtx.$implicit;
      const ctx_r77 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r77.startBranch(city_r74));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, "Create branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const city_r74 = ctx.$implicit;
    const ctx_r73 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](city_r74.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](city_r74.state);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](city_r74.country || "India");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r73.citySaving);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r73.citySaving);
  }
}
function CompanyWorkspaceComponent_section_23_div_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 51)(1, "table", 52)(2, "thead")(3, "tr")(4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "City");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, "State / region");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9, "Country");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](12, CompanyWorkspaceComponent_section_23_div_29_tr_12_Template, 14, 5, "tr", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r65 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r65.cities);
  }
}
function CompanyWorkspaceComponent_section_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r79 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 95)(1, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](3, CompanyWorkspaceComponent_section_23_p_3_Template, 2, 0, "p", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Add your company cities first, then select a city to create branches.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](6, CompanyWorkspaceComponent_section_23_p_6_Template, 4, 1, "p", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "form", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngSubmit", function CompanyWorkspaceComponent_section_23_Template_form_ngSubmit_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r79);
      const ctx_r78 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r78.saveCity());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "div", 96)(9, "label", 97);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10, "City name *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](11, "input", 98);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "div", 96)(13, "label", 99);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, "State / region *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](15, CompanyWorkspaceComponent_section_23_select_15_Template, 5, 2, "select", 100);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](16, CompanyWorkspaceComponent_section_23_input_16_Template, 1, 0, "input", 101);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "div", 96)(18, "label", 102);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](19, "Country *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](20, "input", 103);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "div", 88)(22, "button", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](24, CompanyWorkspaceComponent_section_23_button_24_Template, 2, 1, "button", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](25, "h3", 106);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](26, "Your company cities");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](27, CompanyWorkspaceComponent_section_23_p_27_Template, 2, 0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](28, CompanyWorkspaceComponent_section_23_p_28_Template, 2, 0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](29, CompanyWorkspaceComponent_section_23_div_29_Template, 13, 1, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r7.editingCityId ? "Edit city" : "Add city");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r7.editingCityId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r7.cityError);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroup", ctx_r7.cityForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r7.isIndianCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx_r7.isIndianCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r7.citySaving || ctx_r7.cityForm.invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r7.citySaving ? "Saving..." : ctx_r7.editingCityId ? "Save city" : "Add city");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r7.editingCityId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r7.cityLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx_r7.cityLoading && !ctx_r7.cities.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r7.cities.length);
  }
}
function CompanyWorkspaceComponent_section_24_p_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r86 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "button", 107);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_24_p_11_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r86);
      const ctx_r85 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r85.loadBranches());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Reload branches");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r80 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"]("", ctx_r80.branchError, " ");
  }
}
function CompanyWorkspaceComponent_section_24_p_12_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Add a city first. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "a", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Open Cities");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
}
function CompanyWorkspaceComponent_section_24_option_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r87 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", city_r87._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate2"]("", city_r87.cityName, " - ", city_r87.state, "");
  }
}
function CompanyWorkspaceComponent_section_24_div_23_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 121)(1, "label", 133);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](3, "input", 134);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const field_r88 = ctx.$implicit;
    const ctx_r83 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("for", "branch-" + field_r88);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"]("", ctx_r83.branchLabels[field_r88], " *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("id", "branch-" + field_r88)("type", field_r88 === "phone" ? "tel" : "text")("formControlName", field_r88)("readOnly", field_r88 === "state" || field_r88 === "country")("phoneInputActive", field_r88 === "phone")("domesticPhone", (ctx_r83.branchForm.value.country == null ? null : ctx_r83.branchForm.value.country.toLowerCase()) === "india");
  }
}
function CompanyWorkspaceComponent_section_24_button_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r90 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "button", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_24_button_43_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r90);
      const ctx_r89 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r89.cancelBranchEdit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r84 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r84.branchSaving);
  }
}
const _c0 = function () {
  return ["name", "location", "address", "phone", "pincode", "state", "country"];
};
function CompanyWorkspaceComponent_section_24_Template(rf, ctx) {
  if (rf & 1) {
    const _r92 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 117)(1, "div", 118)(2, "div")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6, "Choose a registered city and enter the branch details.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "a", 119);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "Manage cities ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "span", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10, "\u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](11, CompanyWorkspaceComponent_section_24_p_11_Template, 4, 1, "p", 63);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](12, CompanyWorkspaceComponent_section_24_p_12_Template, 4, 0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](13, "form", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngSubmit", function CompanyWorkspaceComponent_section_24_Template_form_ngSubmit_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r92);
      const ctx_r91 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r91.createBranch());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "div", 121)(15, "label", 122);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, "City *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "select", 123)(18, "option", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](19, "Select a registered city");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](20, CompanyWorkspaceComponent_section_24_option_20_Template, 2, 3, "option", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](22, "State and country fill from the selected city.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](23, CompanyWorkspaceComponent_section_24_div_23_Template, 4, 8, "div", 124);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](24, "div", 121)(25, "label", 125);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](26, "Ownership *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](27, "select", 126)(28, "option", 127);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](29, "Own branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "option", 128);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](31, "Franchise branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](32, "div", 121)(33, "label", 129);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](34, "Branch type *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](35, "select", 130)(36, "option", 131);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](37, "Main branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](38, "option", 132);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](39, "Regular branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](40, "div", 88)(41, "button", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](42);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](43, CompanyWorkspaceComponent_section_24_button_43_Template, 2, 1, "button", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r8.editingBranchId ? "Edit branch" : "Create branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r8.branchError);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx_r8.cities.length && !ctx_r8.cityLoading);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroup", ctx_r8.branchForm);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r8.cities);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpureFunction0"](9, _c0));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r8.branchSaving || ctx_r8.cityLoading || !ctx_r8.cities.length || ctx_r8.branchForm.invalid);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r8.branchSaving ? "Saving\u2026" : ctx_r8.editingBranchId ? "Save branch" : "Create branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r8.editingBranchId);
  }
}
function CompanyWorkspaceComponent_section_25_p_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r93 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r93.walletError);
  }
}
function CompanyWorkspaceComponent_section_25_p_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 142);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r94 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r94.walletMessage);
  }
}
function CompanyWorkspaceComponent_section_25_tr_30_form_19_Template(rf, ctx) {
  if (rf & 1) {
    const _r103 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "form", 151);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngSubmit", function CompanyWorkspaceComponent_section_25_tr_30_form_19_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r103);
      const branch_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
      const ctx_r101 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r101.saveBranchWallet(branch_r96));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "label", 152);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "New wallet balance (\u20B9)");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "div", 153)(4, "input", 154);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngModelChange", function CompanyWorkspaceComponent_section_25_tr_30_form_19_Template_input_ngModelChange_4_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r103);
      const edit_r100 = restoredCtx.ngIf;
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](edit_r100.amount = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "button", 155);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6, "Save balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_25_tr_30_form_19_Template_button_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r103);
      const ctx_r105 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r105.editingWallet = null);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "Cancel");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const edit_r100 = ctx.ngIf;
    const branch_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    const ctx_r97 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("for", "wallet-edit-" + branch_r96._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("id", "wallet-edit-" + branch_r96._id)("ngModel", edit_r100.amount)("disabled", ctx_r97.walletSavingId !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r97.walletSavingId !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r97.walletSavingId !== null);
  }
}
function CompanyWorkspaceComponent_section_25_tr_30_ng_template_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r109 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "form", 156);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngSubmit", function CompanyWorkspaceComponent_section_25_tr_30_ng_template_20_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r109);
      const branch_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
      const ctx_r107 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r107.addBranchWalletCredit(branch_r96));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "input", 157);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngModelChange", function CompanyWorkspaceComponent_section_25_tr_30_ng_template_20_Template_input_ngModelChange_1_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r109);
      const branch_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
      const ctx_r110 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r110.walletAmounts[branch_r96._id] = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "button", 158);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const branch_r96 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]().$implicit;
    const ctx_r99 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngModel", ctx_r99.walletAmounts[branch_r96._id])("disabled", ctx_r99.walletSavingId !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-label", "Amount to add to " + branch_r96.name + " wallet");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r99.walletSavingId !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r99.walletSavingId === branch_r96._id ? "Adding\u2026" : "Add");
  }
}
function CompanyWorkspaceComponent_section_25_tr_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r114 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "tr")(1, "td", 143);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "td")(6, "span", 144);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "td")(9, "span", 145);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "td")(12, "div", 146)(13, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipe"](15, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "button", 147);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_25_tr_30_Template_button_click_16_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r114);
      const branch_r96 = restoredCtx.$implicit;
      const ctx_r113 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r113.editBranchWallet(branch_r96._id));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](17, "i", 148);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](18, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](19, CompanyWorkspaceComponent_section_25_tr_30_form_19_Template, 9, 6, "form", 149);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](20, CompanyWorkspaceComponent_section_25_tr_30_ng_template_20_Template, 4, 5, "ng-template", null, 150, _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplateRefExtractor"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "td")(23, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_section_25_tr_30_Template_button_click_23_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r114);
      const branch_r96 = restoredCtx.$implicit;
      const ctx_r115 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r115.editBranch(branch_r96));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](24, "Edit branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const branch_r96 = ctx.$implicit;
    const _r98 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵreference"](21);
    const ctx_r95 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](branch_r96.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](branch_r96.city);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("franchise", branch_r96.ownershipType === "franchise");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](branch_r96.ownershipType === "franchise" ? "Franchise" : "Own branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](branch_r96.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r95.walletBalances[branch_r96._id] == null ? "\u2014" : _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵpipeBind2"](15, 12, ctx_r95.walletBalances[branch_r96._id] / 100, "INR"));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r95.walletSavingId !== null || ctx_r95.walletBalances[branch_r96._id] == null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-label", "Edit balance for " + branch_r96.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", (ctx_r95.editingWallet == null ? null : ctx_r95.editingWallet.branchId) === branch_r96._id && ctx_r95.editingWallet)("ngIfElse", _r98);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r95.branchSaving);
  }
}
function CompanyWorkspaceComponent_section_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "section", 135)(1, "div", 118)(2, "div")(3, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "Your branches ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "span", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "Your own locations and franchise branches.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](9, CompanyWorkspaceComponent_section_25_p_9_Template, 2, 1, "p", 137);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](10, CompanyWorkspaceComponent_section_25_p_10_Template, 2, 1, "p", 138);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "div", 139)(12, "table", 52)(13, "thead")(14, "tr")(15, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, "Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](17, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](18, "City");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](19, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](20, "Ownership");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](21, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](22, "Branch code");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](23, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](24, "Wallet balance");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](25, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](26, "Wallet actions");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](27, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](28, "Branch actions");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](29, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](30, CompanyWorkspaceComponent_section_25_tr_30_Template, 25, 15, "tr", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](31, "div", 140)(32, "div")(33, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](34, "Branch management");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](35, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](36, "Review branch booking history.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](37, "a", 141);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](38, "View booking history ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](39, "span", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](40, "\u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r9.branches.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r9.walletError);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r9.walletMessage);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](20);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r9.branches);
  }
}
function CompanyWorkspaceComponent_ng_container_26_p_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r116 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r116.error);
  }
}
function CompanyWorkspaceComponent_ng_container_26_div_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 121)(1, "label", 180);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "City access");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "select", 181)(4, "option");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "All company cities");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, "Company Admin manages all cities. Select City Admin to assign a city or Staff to assign a branch.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
}
function CompanyWorkspaceComponent_ng_container_26_ng_container_33_option_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r129 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", city_r129);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](city_r129);
  }
}
function CompanyWorkspaceComponent_ng_container_26_ng_container_33_small_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Add a company city first.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_9_small_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Set up one main branch in this city first.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 121)(1, "label", 184);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Main branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](3, "input", 185);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](4, CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_9_small_4_Template, 2, 0, "small", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r127 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", (ctx_r127.cityMainBranch == null ? null : ctx_r127.cityMainBranch.name) || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r127.form.value.branchCity && !ctx_r127.cityMainBranch);
  }
}
function CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_10_option_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "option", 93);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r133 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("value", branch_r133._id);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](branch_r133.name);
  }
}
function CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_10_small_7_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "No branches available in this city. Create a branch here first.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_10_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 121)(1, "label", 186);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Assigned branch *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "select", 187)(4, "option", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](6, CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_10_option_6_Template, 2, 2, "option", 188);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](7, CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_10_small_7_Template, 2, 0, "small", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r128 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r128.form.value.branchCity ? "Select branch in this city" : "Select a city first");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r128.accountBranches)("ngForTrackBy", ctx_r128.branchTrack);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r128.form.value.branchCity && !ctx_r128.accountBranches.length);
  }
}
function CompanyWorkspaceComponent_ng_container_26_ng_container_33_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "div", 121)(2, "label", 182);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "City *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "select", 183)(5, "option", 78);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6, "Select city first");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](7, CompanyWorkspaceComponent_ng_container_26_ng_container_33_option_7_Template, 2, 2, "option", 79);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](8, CompanyWorkspaceComponent_ng_container_26_ng_container_33_small_8_Template, 2, 0, "small", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](9, CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_9_Template, 5, 2, "div", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](10, CompanyWorkspaceComponent_ng_container_26_ng_container_33_div_10_Template, 8, 4, "div", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r118 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r118.cityChoices);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx_r118.cityChoices.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r118.form.value.role === "admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r118.form.value.role === "staff");
  }
}
function CompanyWorkspaceComponent_ng_container_26_div_42_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 88)(1, "p", 189);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2, "Staff can use bookings, loading, unloading, delivery, Credit Accounts and reports in their assigned branch. Admin creation and company setup are restricted.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
}
function CompanyWorkspaceComponent_ng_container_26_button_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r135 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "button", 111);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_ng_container_26_button_46_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r135);
      const ctx_r134 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r134.cancelStaffEdit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Cancel edit");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r120 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r120.saving);
  }
}
function CompanyWorkspaceComponent_ng_container_26_p_56_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 66);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "Loading accounts\u00E2\u20AC\u00A6");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_26_p_57_Template(rf, ctx) {
  if (rf & 1) {
    const _r137 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](2, "button", 190);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_ng_container_26_p_57_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r137);
      const ctx_r136 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r136.loadStaff());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3, "Retry");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r122 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate1"]("", ctx_r122.listError, " ");
  }
}
function CompanyWorkspaceComponent_ng_container_26_p_58_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](1, "No accounts yet. Create your first account above.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
  }
}
function CompanyWorkspaceComponent_ng_container_26_div_59_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r141 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "tr")(1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "td")(10, "span", 191);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "td")(13, "div", 192)(14, "button", 193);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_ng_container_26_div_59_tr_17_Template_button_click_14_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r141);
      const person_r139 = restoredCtx.$implicit;
      const ctx_r140 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r140.editStaff(person_r139));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](15, "i", 148);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "button", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_ng_container_26_div_59_tr_17_Template_button_click_16_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r141);
      const person_r139 = restoredCtx.$implicit;
      const ctx_r142 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r142.toggleStaffBlocked(person_r139));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const person_r139 = ctx.$implicit;
    const ctx_r138 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](person_r139.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](person_r139.email);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r138.token.roleLabel(person_r139.role));
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"]((person_r139.branchId == null ? null : person_r139.branchId.name) || "Company-wide");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("blocked", person_r139.isBlocked);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](person_r139.isBlocked ? "Blocked" : "Active");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r138.saving || ctx_r138.statusSavingId !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵattribute"]("aria-label", "Edit " + person_r139.name);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r138.saving || ctx_r138.statusSavingId !== null);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r138.statusSavingId === person_r139._id ? "Updating..." : person_r139.isBlocked ? "Unblock" : "Block");
  }
}
function CompanyWorkspaceComponent_ng_container_26_div_59_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](0, "div", 139)(1, "table", 52)(2, "thead")(3, "tr")(4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](7, "Email");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](9, "Role");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](11, "Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, "Status");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](14, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](15, "Actions");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](17, CompanyWorkspaceComponent_ng_container_26_div_59_tr_17_Template, 18, 11, "tr", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r124 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx_r124.staff);
  }
}
function CompanyWorkspaceComponent_ng_container_26_Template(rf, ctx) {
  if (rf & 1) {
    const _r144 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "section", 159)(2, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](4, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](5, "Company Admin manages the company. City Admin manages bookings from branches in their assigned city. Staff work within their assigned branch.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](6, CompanyWorkspaceComponent_ng_container_26_p_6_Template, 2, 1, "p", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "form", 74);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("ngSubmit", function CompanyWorkspaceComponent_ng_container_26_Template_form_ngSubmit_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵrestoreView"](_r144);
      const ctx_r143 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵresetView"](ctx_r143.createStaff());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](8, "div", 121)(9, "label", 160);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10, "Name *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](11, "input", 161);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](12, "div", 121)(13, "label", 162);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](14, "Email *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](15, "input", 163);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](16, "div", 121)(17, "label", 164);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](19, "input", 165);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](20, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](22, "div", 121)(23, "label", 166);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](24, "Role *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](25, "select", 167)(26, "option", 168);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](27, "Company Admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](28, "option", 169);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](29, "City Admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](30, "option", 170);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](31, "Staff");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](32, CompanyWorkspaceComponent_ng_container_26_div_32_Template, 8, 0, "div", 171);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](33, CompanyWorkspaceComponent_ng_container_26_ng_container_33_Template, 11, 4, "ng-container", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](34, "div", 121)(35, "label", 172);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](36, "Username (optional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](37, "input", 173);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](38, "div", 121)(39, "label", 174);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](40, "Phone (optional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](41, "input", 175);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](42, CompanyWorkspaceComponent_ng_container_26_div_42_Template, 3, 0, "div", 176);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](43, "div", 88)(44, "button", 104);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](45);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](46, CompanyWorkspaceComponent_ng_container_26_button_46_Template, 2, 1, "button", 105);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](47, "section", 177)(48, "div", 118)(49, "div")(50, "h2");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](51, "Manage team accounts ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](52, "span", 136);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](53);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](54, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](55, "View Company Admin, City Admin and Staff accounts.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](56, CompanyWorkspaceComponent_ng_container_26_p_56_Template, 2, 0, "p", 62);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](57, CompanyWorkspaceComponent_ng_container_26_p_57_Template, 4, 1, "p", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](58, CompanyWorkspaceComponent_ng_container_26_p_58_Template, 2, 0, "p", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](59, CompanyWorkspaceComponent_ng_container_26_div_59_Template, 18, 1, "div", 178);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](60, "div", 140)(61, "div")(62, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](63, "Admin / Staff sign in");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](64, "p");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](65, "Use the account email and password created above for daily operations.");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](66, "a", 179);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](67, "Open Admin / Staff login ");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](68, "span", 120);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](69, "\u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementContainerEnd"]();
  }
  if (rf & 2) {
    const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r10.editingStaffId ? "Edit team account" : "Create Company Admin / team account");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.error);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("formGroup", ctx_r10.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r10.editingStaffId ? "New password (optional)" : "Password *");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r10.editingStaffId ? "Leave blank to keep the current password. Minimum 8 characters if changed." : "At least 8 characters");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.form.value.role === "company_admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.form.value.role !== "company_admin");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.form.value.role === "staff");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("disabled", ctx_r10.saving);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r10.saving ? "Saving..." : ctx_r10.editingStaffId ? "Save changes" : "Create account");
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.editingStaffId);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtextInterpolate"](ctx_r10.staff.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.loading);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.listError);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", !ctx_r10.loading && !ctx_r10.listError && !ctx_r10.staff.length);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx_r10.staff.length);
  }
}
class CompanyWorkspaceComponent {
  get cityChoices() {
    return (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_2__.citiesForBranches)([...this.cities.map(city => ({
      city: city.cityName
    })), ...this.branches]);
  }
  get accountBranches() {
    return (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_2__.branchesForCity)(this.branches, this.form.value.branchCity);
  }
  get cityMainBranch() {
    return (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_2__.mainBranchForCity)(this.branches, this.form.value.branchCity);
  }
  syncCityAdminBranch() {
    if (this.form.value.role === 'admin') this.form.patchValue({
      branchId: this.cityMainBranch?._id || ''
    });
  }
  updateAssignment(role) {
    for (const key of ['branchCity', 'branchId']) {
      const control = this.form.get(key);
      control?.setValidators(role === 'company_admin' ? [] : [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required]);
      control?.updateValueAndValidity({
        emitEvent: false
      });
    }
    if (role === 'company_admin') this.form.patchValue({
      branchCity: '',
      branchId: ''
    });else this.syncCityAdminBranch();
  }
  loadCompanyAccounts() {
    var _this = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this.accountsLoading || !_this.accountsDate) return;
      _this.accountsLoading = true;
      _this.accountsError = '';
      _this.dailyAccounts = null;
      try {
        _this.dailyAccounts = yield _this.api.get('/workspace/company-accounts/daily', {
          date: _this.accountsDate
        });
      } catch (error) {
        _this.accountsError = _this.api.error(error);
      } finally {
        _this.accountsLoading = false;
      }
    })();
  }
  saveCompanyExpense() {
    var _this2 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this2.expenseSaving || _this2.accountsLoading || !_this2.accountsDate) return;
      _this2.expenseForm.markAllAsTouched();
      if (_this2.expenseForm.invalid) return;
      _this2.expenseSaving = true;
      _this2.expenseError = '';
      try {
        const expense = _this2.expenseForm.getRawValue();
        yield _this2.api.post('/workspace/company-accounts/expenses', {
          ...expense,
          expenseDate: _this2.accountsDate
        });
        _this2.expenseForm.reset({
          branchId: expense.branchId
        });
        yield _this2.loadCompanyAccounts();
      } catch (error) {
        _this2.expenseError = _this2.api.error(error);
      } finally {
        _this2.expenseSaving = false;
      }
    })();
  }
  setPermission(key, event) {
    const values = this.form.get('permissions')?.value || [];
    this.form.get('permissions')?.setValue(event.target.checked ? [...new Set([...values, key])] : values.filter(p => p !== key));
  }
  get isIndianCity() {
    return (this.cityForm.value.country || '').trim().toLowerCase() === 'india';
  }
  get hasLegacyState() {
    return !!this.cityForm.value.state && !this.indianStates.includes(this.cityForm.value.state);
  }
  editStaff(person) {
    if (this.saving || this.statusSavingId) return;
    this.editingStaffId = person._id;
    this.error = '';
    this.message = '';
    this.form.controls.password.setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.minLength(8)]);
    const branchId = person.branchId?._id || person.branchId || '';
    this.form.reset({
      name: person.name || '',
      email: person.email || '',
      password: '',
      role: person.role,
      permissions: person.permissions || ['bookings'],
      branchCity: (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_2__.cityForBranch)(this.branches, branchId) || person.branchId?.city || '',
      branchId,
      username: person.username || '',
      phone: person.phone || ''
    }, {
      emitEvent: false
    });
    this.updateAssignment(person.role);
    this.form.controls.password.updateValueAndValidity();
    document.getElementById('company-team')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
  cancelStaffEdit() {
    if (this.saving) return;
    this.editingStaffId = null;
    this.error = '';
    this.form.controls.password.setValidators([_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.minLength(8)]);
    this.form.reset({
      name: '',
      email: '',
      password: '',
      role: 'company_admin',
      permissions: ['bookings'],
      branchCity: '',
      branchId: '',
      username: '',
      phone: ''
    });
  }
  toggleStaffBlocked(person) {
    if (this.saving || this.statusSavingId) return;
    this.statusSavingId = person._id;
    this.listError = '';
    this.message = '';
    this.http.patch(this.base + '/subadmin-auth/account-status/' + person._id, {
      isBlocked: !person.isBlocked
    }, this.options()).subscribe({
      next: result => {
        this.statusSavingId = null;
        this.staff = this.staff.map(row => row._id === person._id ? {
          ...row,
          isBlocked: result.account.isBlocked
        } : row);
        this.message = result.message;
      },
      error: error => {
        this.statusSavingId = null;
        this.listError = error.error?.message || 'Could not update account status.';
      }
    });
  }
  constructor(fb, http, token, api, route) {
    this.fb = fb;
    this.http = http;
    this.token = token;
    this.api = api;
    this.route = route;
    this.branchLabels = {
      name: 'Branch name',
      city: 'City',
      location: 'Area / location',
      address: 'Address',
      phone: 'Contact number',
      pincode: 'Postal / PIN code',
      state: 'State / region',
      country: 'Country'
    };
    this.accountSubscriptions = [];
    this.branchTrack = (_, b) => b._id;
    this.section = 'overview';
    this.payments = [];
    this.paying = false;
    this.paymentError = '';
    this.sections = [{
      id: 'company-brand',
      label: 'Company logo'
    }, {
      id: 'company-billing',
      label: 'Subscription & payments'
    }, {
      id: 'company-accounts',
      label: 'Company Accounts'
    }, {
      id: 'company-cities',
      label: 'Cities'
    }, {
      id: 'company-branches',
      label: 'Branches'
    }, {
      id: 'company-team',
      label: 'Admins & team'
    }];
    this.accountsDate = new Intl.DateTimeFormat('en-CA', {
      timeZone: 'Asia/Kolkata',
      year: 'numeric',
      month: '2-digit',
      day: '2-digit'
    }).format(new Date());
    this.dailyAccounts = null;
    this.accountsLoading = false;
    this.expenseSaving = false;
    this.accountsError = '';
    this.expenseError = '';
    this.expenseForm = this.fb.nonNullable.group({
      branchId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      expenseType: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.maxLength(100)]],
      amount: [0, [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.min(0.01), _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.max(100000000)]],
      paidThrough: ['Cash', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      invoice: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.maxLength(120)]],
      notes: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.maxLength(500)]]
    });
    this.workPermissions = _service_roles__WEBPACK_IMPORTED_MODULE_3__.WORK_PERMISSIONS;
    this.indianStates = ['Andhra Pradesh', 'Arunachal Pradesh', 'Assam', 'Bihar', 'Chhattisgarh', 'Goa', 'Gujarat', 'Haryana', 'Himachal Pradesh', 'Jharkhand', 'Karnataka', 'Kerala', 'Madhya Pradesh', 'Maharashtra', 'Manipur', 'Meghalaya', 'Mizoram', 'Nagaland', 'Odisha', 'Punjab', 'Rajasthan', 'Sikkim', 'Tamil Nadu', 'Telangana', 'Tripura', 'Uttar Pradesh', 'Uttarakhand', 'West Bengal', 'Andaman and Nicobar Islands', 'Chandigarh', 'Dadra and Nagar Haveli and Daman and Diu', 'Delhi', 'Jammu and Kashmir', 'Ladakh', 'Lakshadweep', 'Puducherry'].sort();
    this.cities = [];
    this.editingCityId = null;
    this.citySaving = false;
    this.cityLoading = false;
    this.cityError = '';
    this.cityForm = this.fb.group({
      cityName: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.maxLength(100)]],
      state: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.maxLength(100)]],
      country: ['India', [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.maxLength(100)]]
    });
    this.staff = [];
    this.branches = [];
    this.loading = false;
    this.saving = false;
    this.branchSaving = false;
    this.editingStaffId = null;
    this.statusSavingId = null;
    this.error = '';
    this.message = '';
    this.listError = '';
    this.branchError = '';
    this.companyId = this.token.getUser()?.company?._id || '';
    this.logoText = '';
    this.savedLogoText = '';
    this.brandingSaving = false;
    this.brandingError = '';
    this.companyName = this.token.getUser()?.company?.name || 'Your company';
    this.form = this.fb.group({
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      email: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.email]],
      password: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.minLength(8)]],
      permissions: [['bookings']],
      role: ['company_admin', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      branchCity: [''],
      branchId: [''],
      username: [''],
      phone: ['']
    });
    this.branchForm = this.fb.group({
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      ownershipType: ['own', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      branchType: ['main', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      cityId: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      city: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      location: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      address: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      phone: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      pincode: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      state: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required],
      country: ['India', _angular_forms__WEBPACK_IMPORTED_MODULE_10__.Validators.required]
    });
    this.base = src_environments_environment__WEBPACK_IMPORTED_MODULE_6__.environment.baseUrl.replace(/\/+$/, '');
    this.courierWalletAlerts = [];
    this.courierWalletAlertError = '';
    this.walletBalances = {};
    this.walletAmounts = {};
    this.walletSavingId = null;
    this.walletError = '';
    this.walletMessage = '';
    this.editingWallet = null;
    this.editingBranchId = null;
  }
  options() {
    return {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_11__.HttpHeaders({
        Authorization: 'Bearer ' + this.token.getToken()
      })
    };
  }
  ngOnInit() {
    this.accountSubscriptions.push(this.branchForm.controls.cityId.valueChanges.subscribe(id => this.syncBranchCity(id || '')), this.form.controls.branchCity.valueChanges.subscribe(() => {
      this.form.patchValue({
        branchId: ''
      });
      this.syncCityAdminBranch();
    }), this.form.controls.role.valueChanges.subscribe(role => this.updateAssignment(role || 'company_admin')));
    this.updateAssignment(this.form.value.role || 'company_admin');
    this.fragmentSubscription = this.route.fragment.subscribe(fragment => {
      this.section = this.sections.some(s => s.id === fragment) ? fragment : 'overview';
      if (this.section === 'company-accounts') void this.loadCompanyAccounts();
    });
    this.loadStaff();
    this.loadBranches();
    void this.loadCourierWalletAlerts();
    this.loadCities();
    this.loadBranding();
    this.loadBilling();
  }
  ngOnDestroy() {
    this.fragmentSubscription?.unsubscribe();
    this.accountSubscriptions.forEach(s => s.unsubscribe());
  }
  loadBilling() {
    var _this3 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this3.paymentError = '';
      try {
        const [billing, payments] = yield Promise.all([_this3.api.get('/billing/status'), _this3.api.get('/billing/history')]);
        _this3.billing = billing;
        _this3.payments = payments;
      } catch (e) {
        _this3.paymentError = _this3.api.error(e);
      }
    })();
  }
  purchase() {
    var _this4 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this4.paying) return;
      _this4.paying = true;
      _this4.paymentError = '';
      try {
        yield _this4.api.pay('subscription');
        _this4.message = 'Payment verified. Monthly subscription activated.';
        yield _this4.loadBilling();
      } catch (e) {
        _this4.paymentError = _this4.api.error(e);
      } finally {
        _this4.paying = false;
      }
    })();
  }
  reconcile(orderId) {
    var _this5 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this5.paying) return;
      _this5.paying = true;
      _this5.paymentError = '';
      try {
        yield _this5.api.post('/billing/reconcile', {
          orderId
        });
        yield _this5.loadBilling();
      } catch (e) {
        _this5.paymentError = _this5.api.error(e);
      } finally {
        _this5.paying = false;
      }
    })();
  }
  loadBranding() {
    if (!this.companyId) return;
    this.http.get(this.base + '/company/branding').subscribe({
      next: result => {
        this.logoText = result.logoText || result.name;
        this.savedLogoText = this.logoText;
        this.companyName = result.name;
      },
      error: () => this.brandingError = 'Could not load company branding.'
    });
  }
  setLogoText(event) {
    this.logoText = event.target.value;
  }
  saveLogoText() {
    if (this.brandingSaving) return;
    this.brandingError = '';
    if (this.logoText.trim() && !/^[a-z]{2}$/i.test(this.logoText.trim())) {
      this.brandingError = 'Enter exactly two letters, or leave blank for company initials.';
      return;
    }
    this.brandingSaving = true;
    this.http.patch(this.base + '/company/update', {
      logoText: this.logoText.trim()
    }, this.options()).subscribe({
      next: result => {
        this.brandingSaving = false;
        this.token.saveUser({
          ...this.token.getUser(),
          role: 'company_admin',
          company: result.company
        });
        this.savedLogoText = this.logoText.trim().toUpperCase();
        this.logoText = this.savedLogoText;
        this.message = 'Your company logo letters have been updated.';
      },
      error: err => {
        this.brandingSaving = false;
        this.brandingError = err.error?.message || 'Could not update logo text.';
      }
    });
  }
  loadStaff() {
    this.loading = true;
    this.listError = '';
    this.http.get(this.base + '/subadmin-auth/subadmins', this.options()).subscribe({
      next: rows => {
        this.staff = rows;
        this.loading = false;
      },
      error: err => {
        this.loading = false;
        if (err.status === 404) this.staff = [];else this.listError = 'Could not load staff. Please retry.';
      }
    });
  }
  loadCourierWalletAlerts() {
    var _this6 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      _this6.courierWalletAlertError = '';
      try {
        _this6.courierWalletAlerts = yield _this6.api.get('/workspace/courier-wallet-alerts');
      } catch (error) {
        _this6.courierWalletAlertError = _this6.api.error(error);
      }
    })();
  }
  editBranchWallet(branchId) {
    const balancePaise = this.walletBalances[branchId];
    if (this.walletSavingId || balancePaise == null) return;
    this.walletError = '';
    this.walletMessage = '';
    const fraction = balancePaise % 100;
    const amount = `${(balancePaise - fraction) / 100}.${String(fraction).padStart(2, '0')}`;
    this.editingWallet = {
      branchId,
      expectedBalancePaise: balancePaise,
      amount
    };
  }
  saveBranchWallet(branch) {
    var _this7 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const edit = _this7.editingWallet;
      if (_this7.walletSavingId || !edit || edit.branchId !== branch._id) return;
      const amount = edit.amount.trim();
      _this7.walletError = '';
      _this7.walletMessage = '';
      if (!/^\d+(?:\.\d{1,2})?$/.test(amount)) {
        _this7.walletError = 'Enter a non-negative balance with up to two decimal places.';
        return;
      }
      _this7.walletSavingId = branch._id;
      try {
        const result = yield _this7.api.patch('/workspace/branches/' + branch._id + '/wallet', {
          amount,
          expectedBalancePaise: edit.expectedBalancePaise
        });
        _this7.walletBalances[branch._id] = result.balancePaise;
        _this7.editingWallet = null;
        _this7.walletMessage = 'Wallet balance updated for ' + branch.name + '.';
      } catch (error) {
        _this7.walletError = _this7.api.error(error);
        if (error.status === 409) {
          _this7.editingWallet = null;
          yield _this7.loadBranchWallets();
        }
      } finally {
        _this7.walletSavingId = null;
      }
    })();
  }
  loadBranchWallets() {
    var _this8 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      try {
        const rows = yield _this8.api.get('/workspace/branch-wallets');
        _this8.walletBalances = Object.fromEntries(rows.map(row => [row.branchId, row.balancePaise]));
      } catch (error) {
        _this8.walletError = _this8.api.error(error);
      }
    })();
  }
  addBranchWalletCredit(branch) {
    var _this9 = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      if (_this9.walletSavingId) return;
      const amount = (_this9.walletAmounts[branch._id] || '').trim();
      _this9.walletError = '';
      _this9.walletMessage = '';
      if (!/^\d+(?:\.\d{1,2})?$/.test(amount) || Number(amount) <= 0) {
        _this9.walletError = 'Enter an amount greater than zero with up to two decimal places.';
        return;
      }
      _this9.walletSavingId = branch._id;
      try {
        const result = yield _this9.api.post('/workspace/branches/' + branch._id + '/wallet/credits', {
          amount
        });
        _this9.walletBalances[branch._id] = result.balancePaise;
        _this9.walletAmounts[branch._id] = '';
        _this9.walletMessage = 'Amount added to ' + branch.name + ' wallet.';
      } catch (error) {
        _this9.walletError = _this9.api.error(error);
      } finally {
        _this9.walletSavingId = null;
      }
    })();
  }
  loadBranches() {
    void this.loadBranchWallets();
    this.branchError = '';
    this.http.get(this.base + '/company/branches', this.options()).subscribe({
      next: rows => {
        this.branches = rows;
        this.syncCityAdminBranch();
      },
      error: err => {
        if (err.status === 404) this.branches = [];else this.branchError = 'Could not load branches. Please retry.';
      }
    });
  }
  createStaff() {
    if (this.saving) return;
    this.form.markAllAsTouched();
    this.error = '';
    this.message = '';
    if (this.form.invalid) {
      this.error = 'Complete the required account details. For City Admin or Staff, select a city and branch.';
      return;
    }
    const value = this.form.getRawValue();
    if (value.role !== 'company_admin' && !value.branchId) {
      this.error = 'Select a branch for City Admin or Staff. Open Branches to create a branch first.';
      return;
    }
    this.saving = true;
    const editing = this.editingStaffId;
    const payload = {
      ...value,
      permissions: value.role === 'staff' ? value.permissions : undefined,
      branchId: value.role === 'company_admin' ? null : value.branchId
    };
    if (editing && !payload.password) delete payload.password;
    const request = editing ? this.http.patch(this.base + '/subadmin-auth/update-profile/' + editing, payload, this.options()) : this.http.post(this.base + '/subadmin-auth/signup-by-company', payload, this.options());
    request.subscribe({
      next: () => {
        this.saving = false;
        this.cancelStaffEdit();
        this.message = editing ? 'Team account updated.' : 'Account created. Staff can now sign in using their email and password.';
        this.loadStaff();
      },
      error: err => {
        this.saving = false;
        this.error = err.error?.message || 'Could not save account. Please try again.';
      }
    });
  }
  loadCities() {
    this.cityLoading = true;
    this.cityError = '';
    this.http.get(this.base + '/multi-router/cities', this.options()).subscribe({
      next: rows => {
        this.cities = rows;
        this.cityLoading = false;
        if (this.branchForm.value.cityId) this.syncBranchCity(this.branchForm.value.cityId);
      },
      error: () => {
        this.cityLoading = false;
        this.cityError = 'Could not load company cities. Please retry.';
      }
    });
  }
  syncBranchCity(id) {
    const city = this.cities.find(c => String(c._id) === String(id));
    this.branchForm.patchValue({
      city: city?.cityName || '',
      state: city?.state || '',
      country: city?.country || 'India'
    }, {
      emitEvent: false
    });
  }
  editCity(city) {
    if (this.citySaving) return;
    this.editingCityId = city._id;
    this.cityError = '';
    this.message = '';
    this.cityForm.reset({
      cityName: city.cityName,
      state: city.state,
      country: city.country || 'India'
    });
    document.getElementById('company-cities')?.scrollIntoView({
      behavior: 'smooth',
      block: 'start'
    });
  }
  cancelCityEdit() {
    if (this.citySaving) return;
    this.editingCityId = null;
    this.cityError = '';
    this.cityForm.reset({
      cityName: '',
      state: '',
      country: 'India'
    });
  }
  saveCity() {
    if (this.citySaving) return;
    this.cityForm.markAllAsTouched();
    this.cityError = '';
    if (this.cityForm.invalid) {
      this.cityError = 'Enter city name, state and country.';
      return;
    }
    this.citySaving = true;
    const editingId = this.editingCityId;
    const request = editingId ? this.http.patch(this.base + '/multi-router/cities/' + editingId, this.cityForm.getRawValue(), this.options()) : this.http.post(this.base + '/multi-router/cities', this.cityForm.getRawValue(), this.options());
    request.subscribe({
      next: result => {
        this.citySaving = false;
        const city = result.city || result.data;
        this.cities = [...this.cities.filter(c => c._id !== city._id), city].sort((a, b) => a.cityName.localeCompare(b.cityName));
        if (editingId) {
          if (this.branchForm.value.cityId === city._id) this.syncBranchCity(city._id);
          this.loadBranches();
          this.message = 'City updated. Linked branch city details were updated too.';
        } else {
          this.branchForm.patchValue({
            cityId: city._id
          });
          this.message = 'City added. Select Create branch to add a branch in this city.';
        }
        this.editingCityId = null;
        this.cityForm.reset({
          cityName: '',
          state: '',
          country: 'India'
        });
      },
      error: err => {
        this.citySaving = false;
        this.cityError = err.error?.message || (editingId ? 'Could not update city.' : 'Could not add city.');
      }
    });
  }
  startBranch(city) {
    this.cancelBranchEdit();
    this.branchForm.patchValue({
      cityId: city._id
    });
    window.location.hash = 'company-branches';
  }
  editBranch(branch) {
    if (this.branchSaving) return;
    this.editingBranchId = branch._id;
    this.branchError = '';
    this.message = '';
    const matchingCity = this.cities.find(city => String(city._id) === String(branch.cityId)) ?? this.cities.find(city => city.cityName === branch.city && city.state === branch.state && city.country === branch.country);
    this.branchForm.reset({
      name: branch.name,
      ownershipType: branch.ownershipType || 'own',
      branchType: branch.branchType || 'normal',
      cityId: matchingCity?._id || '',
      city: branch.city,
      state: branch.state,
      country: branch.country,
      location: branch.location,
      address: branch.address,
      phone: String(branch.phone ?? ''),
      pincode: branch.pincode
    });
    this.branchForm.controls.ownershipType.disable();
    document.getElementById('branch-city')?.focus();
  }
  cancelBranchEdit() {
    this.editingBranchId = null;
    this.branchError = '';
    this.branchForm.controls.ownershipType.enable();
    this.branchForm.reset({
      ownershipType: 'own',
      branchType: 'main',
      cityId: '',
      city: '',
      state: '',
      country: 'India'
    });
  }
  createBranch() {
    if (this.branchSaving) return;
    this.branchForm.markAllAsTouched();
    this.branchError = '';
    if (this.branchForm.invalid || !this.cities.some(c => String(c._id) === String(this.branchForm.value.cityId))) {
      this.branchError = 'Complete all required branch fields.';
      return;
    }
    this.branchSaving = true;
    if (this.editingBranchId) {
      const {
        name,
        branchType,
        cityId,
        location,
        address,
        phone,
        pincode
      } = this.branchForm.getRawValue();
      void this.api.patch('/workspace/branches/' + this.editingBranchId, {
        name,
        branchType,
        cityId,
        location,
        address,
        phone,
        pincode
      }).then(() => {
        this.cancelBranchEdit();
        this.loadBranches();
        this.message = 'Branch details updated.';
      }).catch(error => {
        this.branchError = this.api.error(error);
      }).finally(() => {
        this.branchSaving = false;
      });
      return;
    }
    this.http.post(this.base + '/company/branches', this.branchForm.getRawValue(), this.options()).subscribe({
      next: res => {
        this.branchSaving = false;
        this.branchForm.reset({
          ownershipType: 'own',
          branchType: 'main',
          cityId: '',
          city: '',
          state: '',
          country: 'India'
        });
        this.branches = [...this.branches.filter(b => b._id !== res.data._id), res.data];
        this.loadBranches();
        this.form.patchValue({
          branchCity: (0,_service_branch_options__WEBPACK_IMPORTED_MODULE_2__.cityForBranch)(this.branches, res.data._id),
          branchId: res.data._id
        });
        this.syncCityAdminBranch();
        this.message = 'Branch created. You can assign it to City Admin or Staff.';
      },
      error: err => {
        this.branchSaving = false;
        this.branchError = err.error?.message || 'Could not create branch.';
      }
    });
  }
  static {
    this.ɵfac = function CompanyWorkspaceComponent_Factory(t) {
      return new (t || CompanyWorkspaceComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_11__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](src_app_service_token_service__WEBPACK_IMPORTED_MODULE_7__.TokenService), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_logistics_logistics_api_service__WEBPACK_IMPORTED_MODULE_8__.LogisticsApi), _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_12__.ActivatedRoute));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵdefineComponent"]({
      type: CompanyWorkspaceComponent,
      selectors: [["app-company-workspace"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵStandaloneFeature"]],
      decls: 27,
      vars: 15,
      consts: [[1, "container", "py-3", "company-setup"], [1, "company-workspace-heading"], [1, "workspace-eyebrow"], [3, "text", "letters"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], ["aria-label", "Company setup sections", 1, "company-setup-nav"], ["routerLink", "/create-admin", "fragment", "overview"], ["routerLink", "/create-admin", 3, "fragment", "active", 4, "ngFor", "ngForOf"], ["routerLink", "/courier-services"], ["role", "status", "class", "alert alert-success", 4, "ngIf"], ["class", "alert alert-warning", "aria-labelledby", "courier-wallet-alerts", 4, "ngIf"], ["class", "card p-4", 4, "ngIf"], ["id", "company-brand", "class", "card p-4 mb-4", 4, "ngIf"], [4, "ngIf"], ["id", "company-accounts", "class", "card p-4 mb-4", "aria-labelledby", "company-accounts-title", 4, "ngIf"], ["id", "company-cities", "class", "card p-4", 4, "ngIf"], ["id", "company-branches", "class", "card p-4 branch-panel", 4, "ngIf"], ["class", "card p-4 branch-panel", 4, "ngIf"], ["routerLink", "/create-admin", 3, "fragment"], ["role", "status", 1, "alert", "alert-success"], ["aria-labelledby", "courier-wallet-alerts", 1, "alert", "alert-warning"], ["id", "courier-wallet-alerts", 1, "h5"], ["role", "alert", 4, "ngIf"], ["role", "alert"], [4, "ngFor", "ngForOf"], [1, "card", "p-4"], [1, "setup-steps"], ["routerLink", "/create-admin", "fragment", "company-brand"], ["routerLink", "/create-admin", "fragment", "company-billing"], ["routerLink", "/create-admin", "fragment", "company-cities"], ["routerLink", "/create-admin", "fragment", "company-branches"], ["routerLink", "/create-admin", "fragment", "company-team"], [1, "setup-handoff"], ["routerLink", "/login", 1, "btn", "btn-primary"], ["id", "company-brand", 1, "card", "p-4", "mb-4"], ["for", "workspace-logo-text", 1, "mt-3"], ["id", "workspace-logo-text", "maxlength", "2", "minlength", "2", "placeholder", "Example: AL", 1, "form-control", 2, "text-transform", "uppercase", 3, "value", "input"], ["type", "button", 1, "btn", "btn-primary", "mt-3", 3, "disabled", "click"], ["role", "alert", "class", "text-danger", 4, "ngIf"], ["role", "alert", 1, "text-danger"], ["role", "alert", "class", "alert alert-danger", 4, "ngIf"], [4, "ngIf", "ngIfElse"], ["billingLoading", ""], ["class", "table-responsive", 4, "ngIf"], ["role", "alert", 1, "alert", "alert-danger"], [1, "quota-overview"], ["class", "text-muted", 4, "ngIf"], [1, "setup-actions"], ["type", "button", 1, "btn", "btn-primary", 3, "disabled", "click"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "disabled", "click"], [1, "text-muted"], [1, "table-responsive"], [1, "table"], ["type", "button", "class", "btn btn-outline-secondary btn-sm", 3, "disabled", "click", 4, "ngIf"], ["type", "button", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "disabled", "click"], ["id", "company-accounts", "aria-labelledby", "company-accounts-title", 1, "card", "p-4", "mb-4"], ["id", "company-accounts-title"], [1, "row", "align-items-end", "g-2", "mb-3"], [1, "col-sm-5", "col-lg-3"], ["for", "company-accounts-date", 1, "form-label"], ["id", "company-accounts-date", "type", "date", 1, "form-control", 3, "ngModel", "disabled", "ngModelChange", "change"], [1, "col-auto"], ["role", "status", 4, "ngIf"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], [1, "h5", "border-top", "pt-3"], ["class", "row g-3", 3, "formGroup", "ngSubmit", 4, "ngIf"], ["role", "status"], [1, "row", "g-3", "mb-3"], [1, "col-sm-4"], [1, "border", "rounded", "p-3", "h-100"], [1, "h4"], [1, "row", "mb-3"], [1, "col-7"], [1, "col-5", "text-end"], [1, "row", "g-3", 3, "formGroup", "ngSubmit"], [1, "col-sm-6"], ["for", "expense-branch", 1, "form-label"], ["id", "expense-branch", "formControlName", "branchId", 1, "form-select"], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["for", "expense-type", 1, "form-label"], ["id", "expense-type", "formControlName", "expenseType", "maxlength", "100", 1, "form-control"], ["for", "expense-amount", 1, "form-label"], ["id", "expense-amount", "type", "number", "min", "0.01", "step", "0.01", "formControlName", "amount", 1, "form-control"], ["for", "expense-method", 1, "form-label"], ["id", "expense-method", "formControlName", "paidThrough", 1, "form-select"], ["for", "expense-invoice", 1, "form-label"], ["id", "expense-invoice", "formControlName", "invoice", "maxlength", "120", 1, "form-control"], [1, "col-12"], ["for", "expense-notes", 1, "form-label"], ["id", "expense-notes", "rows", "2", "formControlName", "notes", "maxlength", "500", 1, "form-control"], ["class", "text-danger mb-0", "role", "alert", 4, "ngIf"], ["type", "submit", 1, "btn", "btn-primary", 3, "disabled"], [3, "value"], ["role", "alert", 1, "text-danger", "mb-0"], ["id", "company-cities", 1, "card", "p-4"], [1, "col-md-4"], ["for", "company-city-name"], ["id", "company-city-name", "formControlName", "cityName", "maxlength", "100", "placeholder", "Hyderabad", 1, "form-control"], ["for", "company-city-state"], ["id", "company-city-state", "class", "form-select", "formControlName", "state", 4, "ngIf"], ["id", "company-city-state", "class", "form-control", "formControlName", "state", "maxlength", "100", "placeholder", "Enter state / region", 4, "ngIf"], ["for", "company-city-country"], ["id", "company-city-country", "formControlName", "country", "maxlength", "100", 1, "form-control"], [1, "btn", "btn-primary", 3, "disabled"], ["type", "button", "class", "btn btn-outline-secondary ms-2", 3, "disabled", "click", 4, "ngIf"], [1, "mt-4"], ["type", "button", 1, "btn", "btn-link", 3, "click"], ["id", "company-city-state", "formControlName", "state", 1, "form-select"], [3, "value", 4, "ngIf"], ["id", "company-city-state", "formControlName", "state", "maxlength", "100", "placeholder", "Enter state / region", 1, "form-control"], ["type", "button", 1, "btn", "btn-outline-secondary", "ms-2", 3, "disabled", "click"], ["type", "button", "title", "Edit city", "aria-label", "Edit city", 1, "btn", "btn-outline-secondary", "btn-sm", "me-2", 3, "disabled", "click"], ["xmlns", "http://www.w3.org/2000/svg", "width", "16", "height", "16", "viewBox", "0 0 24 24", "fill", "none", "stroke", "currentColor", "stroke-width", "1.8", "stroke-linecap", "round", "stroke-linejoin", "round", "aria-hidden", "true", "focusable", "false"], ["d", "m16 3 5 5-13 13H3v-5L16 3Z"], ["d", "m14 5 5 5"], ["type", "button", 1, "btn", "btn-outline-primary", "btn-sm", 3, "disabled", "click"], ["id", "company-branches", 1, "card", "p-4", "branch-panel"], [1, "branch-section-head"], ["routerLink", "/create-admin", "fragment", "company-cities", 1, "branch-action"], ["aria-hidden", "true"], [1, "col-md-6"], ["for", "branch-city"], ["id", "branch-city", "formControlName", "cityId", 1, "form-select"], ["class", "col-md-6", 4, "ngFor", "ngForOf"], ["for", "ownership-type"], ["id", "ownership-type", "formControlName", "ownershipType", 1, "form-select"], ["value", "own"], ["value", "franchise"], ["for", "branch-type"], ["id", "branch-type", "formControlName", "branchType", 1, "form-select"], ["value", "main"], ["value", "normal"], [1, "text-capitalize", 3, "for"], [1, "form-control", 3, "id", "type", "formControlName", "readOnly", "phoneInputActive", "domesticPhone"], [1, "card", "p-4", "branch-panel"], [1, "branch-count"], ["class", "text-danger", "role", "alert", 4, "ngIf"], ["class", "text-success", "role", "status", 4, "ngIf"], [1, "table-responsive", "branch-table"], [1, "branch-manage-footer"], ["routerLink", "/franchise-allowance", 1, "branch-action"], ["role", "status", 1, "text-success"], [1, "branch-name"], [1, "branch-ownership"], [1, "branch-code"], [1, "d-inline-flex", "align-items-center", "gap-2"], ["type", "button", "title", "Edit balance", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "disabled", "click"], ["aria-hidden", "true", 1, "pi", "pi-pencil"], [3, "ngSubmit", 4, "ngIf", "ngIfElse"], ["walletTopUp", ""], [3, "ngSubmit"], [3, "for"], [1, "d-flex", "gap-2"], ["type", "text", "inputmode", "decimal", "name", "newBalance", "required", "", 1, "form-control", "form-control-sm", 3, "id", "ngModel", "disabled", "ngModelChange"], ["type", "submit", 1, "btn", "btn-primary", "btn-sm", 3, "disabled"], [1, "d-flex", "gap-2", 3, "ngSubmit"], ["type", "text", "inputmode", "decimal", "placeholder", "Amount (\u20B9)", "name", "walletAmount", "required", "", 1, "form-control", "form-control-sm", 3, "ngModel", "disabled", "ngModelChange"], ["type", "submit", 1, "btn", "btn-outline-primary", "btn-sm", 3, "disabled"], ["id", "company-team", 1, "card", "p-4", "mb-4"], ["for", "staff-name"], ["id", "staff-name", "formControlName", "name", 1, "form-control"], ["for", "staff-email"], ["id", "staff-email", "type", "email", "formControlName", "email", 1, "form-control"], ["for", "staff-password"], ["id", "staff-password", "type", "password", "autocomplete", "new-password", "formControlName", "password", 1, "form-control"], ["for", "role"], ["id", "role", "formControlName", "role", 1, "form-select"], ["value", "company_admin"], ["value", "admin"], ["value", "staff"], ["class", "col-md-6", 4, "ngIf"], ["for", "staff-user"], ["id", "staff-user", "formControlName", "username", 1, "form-control"], ["for", "staff-phone"], ["id", "staff-phone", "type", "tel", "formControlName", "phone", "domesticPhone", "", 1, "form-control"], ["class", "col-12", 4, "ngIf"], [1, "card", "p-4", "mb-4", "branch-panel"], ["class", "table-responsive branch-table", 4, "ngIf"], ["routerLink", "/login", 1, "branch-action"], ["for", "company-admin-city"], ["id", "company-admin-city", "disabled", "", 1, "form-select"], ["for", "staff-city"], ["id", "staff-city", "formControlName", "branchCity", 1, "form-select"], ["for", "staff-main-branch"], ["id", "staff-main-branch", "placeholder", "Select a city", "readonly", "", 1, "form-control", 3, "value"], ["for", "staff-branch"], ["id", "staff-branch", "formControlName", "branchId", 1, "form-select"], [3, "value", 4, "ngFor", "ngForOf", "ngForTrackBy"], [1, "text-muted", "small"], [1, "btn", "btn-link", 3, "click"], [1, "account-state"], [1, "team-actions"], ["type", "button", "title", "Edit account", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "disabled", "click"]],
      template: function CompanyWorkspaceComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](1, "main", 0)(2, "header", 1)(3, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](4, "COMPANY SETUP");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](5, "div");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelement"](6, "app-company-logo", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](7, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](8, "Subscription, branding, branches and admin accounts in one place.");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](9, "button", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵlistener"]("click", function CompanyWorkspaceComponent_Template_button_click_9_listener() {
            return ctx.token.signOut();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](10, "Sign out");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](11, "nav", 5)(12, "a", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](13, "Overview");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](14, CompanyWorkspaceComponent_a_14_Template, 2, 4, "a", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementStart"](15, "a", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtext"](16, "Courier Services");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](17, CompanyWorkspaceComponent_p_17_Template, 2, 1, "p", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](18, CompanyWorkspaceComponent_section_18_Template, 5, 2, "section", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](19, CompanyWorkspaceComponent_section_19_Template, 53, 0, "section", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](20, CompanyWorkspaceComponent_section_20_Template, 12, 6, "section", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](21, CompanyWorkspaceComponent_ng_container_21_Template, 15, 5, "ng-container", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](22, CompanyWorkspaceComponent_section_22_Template, 20, 8, "section", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](23, CompanyWorkspaceComponent_section_23_Template, 30, 12, "section", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](24, CompanyWorkspaceComponent_section_24_Template, 44, 10, "section", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](25, CompanyWorkspaceComponent_section_25_Template, 41, 4, "section", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵtemplate"](26, CompanyWorkspaceComponent_ng_container_26_Template, 70, 16, "ng-container", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵelementEnd"]();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("text", ctx.companyName)("letters", ctx.savedLogoText);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵclassProp"]("active", ctx.section === "overview");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngForOf", ctx.sections);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.message);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.courierWalletAlerts.length || ctx.courierWalletAlertError);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.section === "overview");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.section === "company-brand" && ctx.companyId);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.section === "company-billing");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.section === "company-accounts");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.section === "company-cities");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.section === "company-branches");
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.section === "company-branches" && ctx.branches.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_9__["ɵɵproperty"]("ngIf", ctx.section === "company-team");
        }
      },
      dependencies: [_shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_1__.DomesticPhoneDirective, _header_header_component__WEBPACK_IMPORTED_MODULE_4__.HeaderComponent, _shared_company_logo_company_logo_component__WEBPACK_IMPORTED_MODULE_5__.CompanyLogoComponent, _angular_common__WEBPACK_IMPORTED_MODULE_13__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_13__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_13__.TitleCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_13__.CurrencyPipe, _angular_common__WEBPACK_IMPORTED_MODULE_13__.DatePipe, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_10__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_10__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.MinValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.NgForm, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_10__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_12__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_12__.RouterLink],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.company-setup-nav[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 7px;\n  flex-wrap: wrap;\n  border-bottom: 1px solid #dce5e3;\n  padding-bottom: 12px;\n  margin: 18px 0 22px;\n}\n\n.company-setup-nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  padding: 9px 13px;\n  color: #526c63;\n  text-decoration: none;\n  font-size: 13px;\n  border-radius: 5px;\n}\n\n.company-setup-nav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%] {\n  background: #e9f2ed;\n  color: #28553c;\n  font-weight: 600;\n}\n\n.setup-steps[_ngcontent-%COMP%] {\n  padding-left: 24px;\n  margin: 24px 0;\n}\n\n.setup-steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%] {\n  padding: 15px 0 15px 8px;\n  border-bottom: 1px solid #e7ece8;\n}\n\n.setup-steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n  display: inline-block;\n  vertical-align: top;\n  width: 75%;\n}\n\n.setup-steps[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .setup-handoff[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #718078;\n  margin: 7px 0;\n}\n\n.setup-steps[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #3e6b52;\n  text-decoration: none;\n}\n\n.setup-handoff[_ngcontent-%COMP%] {\n  margin-top: 16px;\n}\n\n.quota-overview[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 35px;\n  flex-wrap: wrap;\n  margin: 24px 0;\n}\n\n.quota-overview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.quota-overview[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #718078;\n}\n\n.quota-overview[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 25px;\n  color: #345943;\n}\n\n.setup-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  flex-wrap: wrap;\n  margin-top: 18px;\n}\n\nh2[_ngcontent-%COMP%] {\n  font-size: 19px;\n}\n\nh3[_ngcontent-%COMP%] {\n  font-size: 17px;\n  margin-top: 25px;\n}\n\n@media (max-width: 650px) {\n  .company-setup-nav[_ngcontent-%COMP%] {\n    gap: 3px;\n  }\n  .company-setup-nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n    padding: 8px;\n    font-size: 12px;\n  }\n  .setup-steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    > div[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .setup-steps[_ngcontent-%COMP%]   li[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] {\n    display: inline-block;\n    margin-top: 8px;\n  }\n  .quota-overview[_ngcontent-%COMP%] {\n    gap: 22px;\n  }\n}\n.branch-panel[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n  border-color: #dce5df;\n  border-radius: 10px;\n}\n\n.branch-section-head[_ngcontent-%COMP%], .branch-manage-footer[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  gap: 16px;\n}\n\n.branch-section-head[_ngcontent-%COMP%] {\n  margin-bottom: 20px;\n}\n\n.branch-section-head[_ngcontent-%COMP%]   h2[_ngcontent-%COMP%] {\n  margin: 0 0 7px;\n  color: #263d30;\n}\n\n.branch-section-head[_ngcontent-%COMP%]   p[_ngcontent-%COMP%], .branch-manage-footer[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #66766d;\n  font-size: 13px;\n  line-height: 1.5;\n}\n\n.branch-action[_ngcontent-%COMP%], .setup-steps[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: inline-flex;\n  align-items: center;\n  justify-content: center;\n  gap: 10px;\n  min-height: 38px;\n  padding: 8px 13px;\n  border: 1px solid #cbd9cf;\n  border-radius: 6px;\n  background: #f5f8f5;\n  color: #315c40;\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: none;\n  white-space: nowrap;\n}\n\n.branch-action[_ngcontent-%COMP%]:hover, .setup-steps[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: #e8f0e9;\n  border-color: #91ac98;\n}\n\n.branch-action[_ngcontent-%COMP%]:focus-visible, .setup-steps[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:focus-visible {\n  outline: 2px solid #315c40;\n  outline-offset: 3px;\n}\n\n.branch-count[_ngcontent-%COMP%] {\n  display: inline-block;\n  margin-left: 5px;\n  padding: 3px 8px;\n  background: #eaf1eb;\n  color: #41644b;\n  border-radius: 20px;\n  font-size: 12px;\n  vertical-align: middle;\n}\n\n.branch-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f5f7f5;\n  color: #617066;\n  font-size: 12px;\n  font-weight: 600;\n}\n\n.branch-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .branch-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 13px 14px;\n  vertical-align: middle;\n  border-color: #e7ece8;\n}\n\n.branch-name[_ngcontent-%COMP%] {\n  font-weight: 600;\n  color: #2f4235;\n}\n\n.branch-ownership[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 4px 9px;\n  border-radius: 4px;\n  background: #edf4ef;\n  color: #3e6549;\n  font-size: 12px;\n}\n\n.branch-ownership.franchise[_ngcontent-%COMP%] {\n  background: #f6f1e7;\n  color: #806737;\n}\n\n.branch-code[_ngcontent-%COMP%] {\n  color: #68776e;\n  font-size: 12px;\n}\n\n.branch-manage-footer[_ngcontent-%COMP%] {\n  padding: 16px;\n  background: #f7f9f7;\n  border: 1px solid #e5ebe6;\n  border-radius: 7px;\n  margin-top: 8px;\n}\n\n.branch-manage-footer[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 4px;\n  font-size: 13px;\n  color: #344b3c;\n}\n\n.branch-panel[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 500;\n  color: #405348;\n  margin-bottom: 6px;\n}\n\n.branch-panel[_ngcontent-%COMP%]   form[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 12px;\n  color: #718078;\n  margin-top: 5px;\n}\n\n@media (max-width: 650px) {\n  .branch-section-head[_ngcontent-%COMP%], .branch-manage-footer[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    flex-direction: column;\n  }\n  .branch-manage-footer[_ngcontent-%COMP%]   .branch-action[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n  .branch-table[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], .branch-table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n    padding: 10px;\n    white-space: nowrap;\n  }\n}\n.account-state[_ngcontent-%COMP%] {\n  padding: 4px 8px;\n  border-radius: 4px;\n  background: #edf4ef;\n  color: #356447;\n  font-size: 12px;\n}\n\n.account-state.blocked[_ngcontent-%COMP%] {\n  background: #f9eded;\n  color: #934444;\n}\n\n.team-actions[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 6px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvVVNFUi9jb21wYW55LXdvcmtzcGFjZS9jb21wYW55LXdvcmtzcGFjZS5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQTtFQUFNLGNBQUE7QUFDTjs7QUFEb0I7RUFBbUIsYUFBQTtFQUFhLFFBQUE7RUFBUSxlQUFBO0VBQWUsZ0NBQUE7RUFBZ0Msb0JBQUE7RUFBb0IsbUJBQUE7QUFVL0g7O0FBVmtKO0VBQXFCLGlCQUFBO0VBQWlCLGNBQUE7RUFBYyxxQkFBQTtFQUFxQixlQUFBO0VBQWUsa0JBQUE7QUFrQjFPOztBQWxCNFA7RUFBNEIsbUJBQUE7RUFBbUIsY0FBQTtFQUFjLGdCQUFBO0FBd0J6VDs7QUF4QnlVO0VBQWEsa0JBQUE7RUFBa0IsY0FBQTtBQTZCeFc7O0FBN0JzWDtFQUFnQix3QkFBQTtFQUF3QixnQ0FBQTtBQWtDOVo7O0FBbEM4YjtFQUFvQixxQkFBQTtFQUFxQixtQkFBQTtFQUFtQixVQUFBO0FBd0MxZjs7QUF4Q29nQjtFQUFnQyxlQUFBO0VBQWUsY0FBQTtFQUFjLGFBQUE7QUE4Q2prQjs7QUE5QzhrQjtFQUFlLGVBQUE7RUFBZSxjQUFBO0VBQWMscUJBQUE7QUFvRDFuQjs7QUFwRCtvQjtFQUFlLGdCQUFBO0FBd0Q5cEI7O0FBeEQ4cUI7RUFBZ0IsYUFBQTtFQUFhLFNBQUE7RUFBUyxlQUFBO0VBQWUsY0FBQTtBQStEbnVCOztBQS9EaXZCO0VBQXFCLGFBQUE7RUFBYSxzQkFBQTtFQUFzQixRQUFBO0FBcUV6eUI7O0FBckVpekI7RUFBc0IsZUFBQTtFQUFlLGNBQUE7QUEwRXQxQjs7QUExRW8yQjtFQUF1QixlQUFBO0VBQWUsY0FBQTtBQStFMTRCOztBQS9FdzVCO0VBQWUsYUFBQTtFQUFhLFNBQUE7RUFBUyxlQUFBO0VBQWUsZ0JBQUE7QUFzRjU4Qjs7QUF0RjQ5QjtFQUFHLGVBQUE7QUEwRi85Qjs7QUExRjgrQjtFQUFHLGVBQUE7RUFBZSxnQkFBQTtBQStGaGdDOztBQS9GZ2hDO0VBQXdCO0lBQW1CLFFBQUE7RUFvR3pqQztFQXBHaWtDO0lBQXFCLFlBQUE7SUFBWSxlQUFBO0VBd0dsbUM7RUF4R2luQztJQUFvQixXQUFBO0VBMkdyb0M7RUEzR2dwQztJQUFrQixxQkFBQTtJQUFxQixlQUFBO0VBK0d2ckM7RUEvR3NzQztJQUFnQixTQUFBO0VBa0h0dEM7QUFDRjtBQWpIQTtFQUFjLG1CQUFBO0VBQW1CLHFCQUFBO0VBQXFCLG1CQUFBO0FBc0h0RDs7QUF0SHlFO0VBQTJDLGFBQUE7RUFBYSxtQkFBQTtFQUFtQiw4QkFBQTtFQUE4QixTQUFBO0FBNkhsTDs7QUE3SDJMO0VBQXFCLG1CQUFBO0FBaUloTjs7QUFqSW1PO0VBQXdCLGVBQUE7RUFBZSxjQUFBO0FBc0kxUTs7QUF0SXdSO0VBQStDLFNBQUE7RUFBUyxjQUFBO0VBQWMsZUFBQTtFQUFlLGdCQUFBO0FBNkk3Vzs7QUE3STZYO0VBQThCLG9CQUFBO0VBQW9CLG1CQUFBO0VBQW1CLHVCQUFBO0VBQXVCLFNBQUE7RUFBUyxnQkFBQTtFQUFnQixpQkFBQTtFQUFpQix5QkFBQTtFQUF5QixrQkFBQTtFQUFrQixtQkFBQTtFQUFtQixjQUFBO0VBQWMsZUFBQTtFQUFlLGdCQUFBO0VBQWdCLHFCQUFBO0VBQXFCLG1CQUFBO0FBOEpub0I7O0FBOUpzcEI7RUFBMEMsbUJBQUE7RUFBbUIscUJBQUE7QUFtS250Qjs7QUFuS3d1QjtFQUEwRCwwQkFBQTtFQUEwQixtQkFBQTtBQXdLNXpCOztBQXhLKzBCO0VBQWMscUJBQUE7RUFBcUIsZ0JBQUE7RUFBZ0IsZ0JBQUE7RUFBZ0IsbUJBQUE7RUFBbUIsY0FBQTtFQUFjLG1CQUFBO0VBQW1CLGVBQUE7RUFBZSxzQkFBQTtBQW1McjlCOztBQW5MMitCO0VBQWlCLG1CQUFBO0VBQW1CLGNBQUE7RUFBYyxlQUFBO0VBQWUsZ0JBQUE7QUEwTDVpQzs7QUExTDRqQztFQUFrQyxrQkFBQTtFQUFrQixzQkFBQTtFQUFzQixxQkFBQTtBQWdNdG9DOztBQWhNMnBDO0VBQWEsZ0JBQUE7RUFBZ0IsY0FBQTtBQXFNeHJDOztBQXJNc3NDO0VBQWtCLHFCQUFBO0VBQXFCLGdCQUFBO0VBQWdCLGtCQUFBO0VBQWtCLG1CQUFBO0VBQW1CLGNBQUE7RUFBYyxlQUFBO0FBOE1oekM7O0FBOU0rekM7RUFBNEIsbUJBQUE7RUFBbUIsY0FBQTtBQW1OOTJDOztBQW5ONDNDO0VBQWEsY0FBQTtFQUFjLGVBQUE7QUF3TnY1Qzs7QUF4TnM2QztFQUFzQixhQUFBO0VBQWEsbUJBQUE7RUFBbUIseUJBQUE7RUFBeUIsa0JBQUE7RUFBa0IsZUFBQTtBQWdPdmdEOztBQWhPc2hEO0VBQTZCLGNBQUE7RUFBYyxrQkFBQTtFQUFrQixlQUFBO0VBQWUsY0FBQTtBQXVPbG1EOztBQXZPZ25EO0VBQXlCLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixjQUFBO0VBQWMsa0JBQUE7QUE4T3RyRDs7QUE5T3dzRDtFQUF5QixjQUFBO0VBQWMsZUFBQTtFQUFlLGNBQUE7RUFBYyxlQUFBO0FBcVA1d0Q7O0FBclAyeEQ7RUFBd0I7SUFBMkMsdUJBQUE7SUFBdUIsc0JBQUE7RUEyUG4zRDtFQTNQeTREO0lBQXFDLFdBQUE7RUE4UDk2RDtFQTlQeTdEO0lBQWtDLGFBQUE7SUFBYSxtQkFBQTtFQWtReCtEO0FBQ0Y7QUFsUUE7RUFBZSxnQkFBQTtFQUFnQixrQkFBQTtFQUFrQixtQkFBQTtFQUFtQixjQUFBO0VBQWMsZUFBQTtBQXlRbEY7O0FBelFpRztFQUF1QixtQkFBQTtFQUFtQixjQUFBO0FBOFEzSTs7QUE5UXlKO0VBQWMsYUFBQTtFQUFhLG1CQUFBO0VBQW1CLFFBQUE7QUFvUnZNIiwic291cmNlc0NvbnRlbnQiOlsiXHJcbjpob3N0e2Rpc3BsYXk6YmxvY2t9LmNvbXBhbnktc2V0dXAtbmF2e2Rpc3BsYXk6ZmxleDtnYXA6N3B4O2ZsZXgtd3JhcDp3cmFwO2JvcmRlci1ib3R0b206MXB4IHNvbGlkICNkY2U1ZTM7cGFkZGluZy1ib3R0b206MTJweDttYXJnaW46MThweCAwIDIycHh9LmNvbXBhbnktc2V0dXAtbmF2IGF7cGFkZGluZzo5cHggMTNweDtjb2xvcjojNTI2YzYzO3RleHQtZGVjb3JhdGlvbjpub25lO2ZvbnQtc2l6ZToxM3B4O2JvcmRlci1yYWRpdXM6NXB4fS5jb21wYW55LXNldHVwLW5hdiBhLmFjdGl2ZXtiYWNrZ3JvdW5kOiNlOWYyZWQ7Y29sb3I6IzI4NTUzYztmb250LXdlaWdodDo2MDB9LnNldHVwLXN0ZXBze3BhZGRpbmctbGVmdDoyNHB4O21hcmdpbjoyNHB4IDB9LnNldHVwLXN0ZXBzIGxpe3BhZGRpbmc6MTVweCAwIDE1cHggOHB4O2JvcmRlci1ib3R0b206MXB4IHNvbGlkICNlN2VjZTh9LnNldHVwLXN0ZXBzIGxpPmRpdntkaXNwbGF5OmlubGluZS1ibG9jazt2ZXJ0aWNhbC1hbGlnbjp0b3A7d2lkdGg6NzUlfS5zZXR1cC1zdGVwcyBwLC5zZXR1cC1oYW5kb2ZmIHB7Zm9udC1zaXplOjEzcHg7Y29sb3I6IzcxODA3ODttYXJnaW46N3B4IDB9LnNldHVwLXN0ZXBzIGF7Zm9udC1zaXplOjEycHg7Y29sb3I6IzNlNmI1Mjt0ZXh0LWRlY29yYXRpb246bm9uZX0uc2V0dXAtaGFuZG9mZnttYXJnaW4tdG9wOjE2cHh9LnF1b3RhLW92ZXJ2aWV3e2Rpc3BsYXk6ZmxleDtnYXA6MzVweDtmbGV4LXdyYXA6d3JhcDttYXJnaW46MjRweCAwfS5xdW90YS1vdmVydmlldyBzcGFue2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47Z2FwOjhweH0ucXVvdGEtb3ZlcnZpZXcgc21hbGx7Zm9udC1zaXplOjEycHg7Y29sb3I6IzcxODA3OH0ucXVvdGEtb3ZlcnZpZXcgc3Ryb25ne2ZvbnQtc2l6ZToyNXB4O2NvbG9yOiMzNDU5NDN9LnNldHVwLWFjdGlvbnN7ZGlzcGxheTpmbGV4O2dhcDoxMnB4O2ZsZXgtd3JhcDp3cmFwO21hcmdpbi10b3A6MThweH1oMntmb250LXNpemU6MTlweH1oM3tmb250LXNpemU6MTdweDttYXJnaW4tdG9wOjI1cHh9QG1lZGlhKG1heC13aWR0aDo2NTBweCl7LmNvbXBhbnktc2V0dXAtbmF2e2dhcDozcHh9LmNvbXBhbnktc2V0dXAtbmF2IGF7cGFkZGluZzo4cHg7Zm9udC1zaXplOjEycHh9LnNldHVwLXN0ZXBzIGxpPmRpdnt3aWR0aDoxMDAlfS5zZXR1cC1zdGVwcyBsaT5he2Rpc3BsYXk6aW5saW5lLWJsb2NrO21hcmdpbi10b3A6OHB4fS5xdW90YS1vdmVydmlld3tnYXA6MjJweH19XHJcblxyXG4uYnJhbmNoLXBhbmVse21hcmdpbi1ib3R0b206MjBweDtib3JkZXItY29sb3I6I2RjZTVkZjtib3JkZXItcmFkaXVzOjEwcHh9LmJyYW5jaC1zZWN0aW9uLWhlYWQsLmJyYW5jaC1tYW5hZ2UtZm9vdGVye2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OnNwYWNlLWJldHdlZW47Z2FwOjE2cHh9LmJyYW5jaC1zZWN0aW9uLWhlYWR7bWFyZ2luLWJvdHRvbToyMHB4fS5icmFuY2gtc2VjdGlvbi1oZWFkIGgye21hcmdpbjowIDAgN3B4O2NvbG9yOiMyNjNkMzB9LmJyYW5jaC1zZWN0aW9uLWhlYWQgcCwuYnJhbmNoLW1hbmFnZS1mb290ZXIgcHttYXJnaW46MDtjb2xvcjojNjY3NjZkO2ZvbnQtc2l6ZToxM3B4O2xpbmUtaGVpZ2h0OjEuNX0uYnJhbmNoLWFjdGlvbiwuc2V0dXAtc3RlcHMgYXtkaXNwbGF5OmlubGluZS1mbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO2dhcDoxMHB4O21pbi1oZWlnaHQ6MzhweDtwYWRkaW5nOjhweCAxM3B4O2JvcmRlcjoxcHggc29saWQgI2NiZDljZjtib3JkZXItcmFkaXVzOjZweDtiYWNrZ3JvdW5kOiNmNWY4ZjU7Y29sb3I6IzMxNWM0MDtmb250LXNpemU6MTNweDtmb250LXdlaWdodDo2MDA7dGV4dC1kZWNvcmF0aW9uOm5vbmU7d2hpdGUtc3BhY2U6bm93cmFwfS5icmFuY2gtYWN0aW9uOmhvdmVyLC5zZXR1cC1zdGVwcyBhOmhvdmVye2JhY2tncm91bmQ6I2U4ZjBlOTtib3JkZXItY29sb3I6IzkxYWM5OH0uYnJhbmNoLWFjdGlvbjpmb2N1cy12aXNpYmxlLC5zZXR1cC1zdGVwcyBhOmZvY3VzLXZpc2libGV7b3V0bGluZToycHggc29saWQgIzMxNWM0MDtvdXRsaW5lLW9mZnNldDozcHh9LmJyYW5jaC1jb3VudHtkaXNwbGF5OmlubGluZS1ibG9jazttYXJnaW4tbGVmdDo1cHg7cGFkZGluZzozcHggOHB4O2JhY2tncm91bmQ6I2VhZjFlYjtjb2xvcjojNDE2NDRiO2JvcmRlci1yYWRpdXM6MjBweDtmb250LXNpemU6MTJweDt2ZXJ0aWNhbC1hbGlnbjptaWRkbGV9LmJyYW5jaC10YWJsZSB0aHtiYWNrZ3JvdW5kOiNmNWY3ZjU7Y29sb3I6IzYxNzA2Njtmb250LXNpemU6MTJweDtmb250LXdlaWdodDo2MDB9LmJyYW5jaC10YWJsZSB0ZCwuYnJhbmNoLXRhYmxlIHRoe3BhZGRpbmc6MTNweCAxNHB4O3ZlcnRpY2FsLWFsaWduOm1pZGRsZTtib3JkZXItY29sb3I6I2U3ZWNlOH0uYnJhbmNoLW5hbWV7Zm9udC13ZWlnaHQ6NjAwO2NvbG9yOiMyZjQyMzV9LmJyYW5jaC1vd25lcnNoaXB7ZGlzcGxheTppbmxpbmUtYmxvY2s7cGFkZGluZzo0cHggOXB4O2JvcmRlci1yYWRpdXM6NHB4O2JhY2tncm91bmQ6I2VkZjRlZjtjb2xvcjojM2U2NTQ5O2ZvbnQtc2l6ZToxMnB4fS5icmFuY2gtb3duZXJzaGlwLmZyYW5jaGlzZXtiYWNrZ3JvdW5kOiNmNmYxZTc7Y29sb3I6IzgwNjczN30uYnJhbmNoLWNvZGV7Y29sb3I6IzY4Nzc2ZTtmb250LXNpemU6MTJweH0uYnJhbmNoLW1hbmFnZS1mb290ZXJ7cGFkZGluZzoxNnB4O2JhY2tncm91bmQ6I2Y3ZjlmNztib3JkZXI6MXB4IHNvbGlkICNlNWViZTY7Ym9yZGVyLXJhZGl1czo3cHg7bWFyZ2luLXRvcDo4cHh9LmJyYW5jaC1tYW5hZ2UtZm9vdGVyIHN0cm9uZ3tkaXNwbGF5OmJsb2NrO21hcmdpbi1ib3R0b206NHB4O2ZvbnQtc2l6ZToxM3B4O2NvbG9yOiMzNDRiM2N9LmJyYW5jaC1wYW5lbCBmb3JtIGxhYmVse2ZvbnQtc2l6ZToxM3B4O2ZvbnQtd2VpZ2h0OjUwMDtjb2xvcjojNDA1MzQ4O21hcmdpbi1ib3R0b206NnB4fS5icmFuY2gtcGFuZWwgZm9ybSBzbWFsbHtkaXNwbGF5OmJsb2NrO2ZvbnQtc2l6ZToxMnB4O2NvbG9yOiM3MTgwNzg7bWFyZ2luLXRvcDo1cHh9QG1lZGlhKG1heC13aWR0aDo2NTBweCl7LmJyYW5jaC1zZWN0aW9uLWhlYWQsLmJyYW5jaC1tYW5hZ2UtZm9vdGVye2FsaWduLWl0ZW1zOmZsZXgtc3RhcnQ7ZmxleC1kaXJlY3Rpb246Y29sdW1ufS5icmFuY2gtbWFuYWdlLWZvb3RlciAuYnJhbmNoLWFjdGlvbnt3aWR0aDoxMDAlfS5icmFuY2gtdGFibGUgdGQsLmJyYW5jaC10YWJsZSB0aHtwYWRkaW5nOjEwcHg7d2hpdGUtc3BhY2U6bm93cmFwfX1cclxuLmFjY291bnQtc3RhdGV7cGFkZGluZzo0cHggOHB4O2JvcmRlci1yYWRpdXM6NHB4O2JhY2tncm91bmQ6I2VkZjRlZjtjb2xvcjojMzU2NDQ3O2ZvbnQtc2l6ZToxMnB4fS5hY2NvdW50LXN0YXRlLmJsb2NrZWR7YmFja2dyb3VuZDojZjllZGVkO2NvbG9yOiM5MzQ0NDR9LnRlYW0tYWN0aW9uc3tkaXNwbGF5OmZsZXg7YWxpZ24taXRlbXM6Y2VudGVyO2dhcDo2cHh9XHJcbiJdLCJzb3VyY2VSb290IjoiIn0= */"]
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
//# sourceMappingURL=src_app_USER_company-workspace_company-workspace_component_ts.js.map