"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["default-src_app_logistics_logistics-shell_component_ts-src_app_shared_domestic-phone_directive_ts"],{

/***/ 95835:
/*!********************************************************!*\
  !*** ./src/app/logistics/logistics-shell.component.ts ***!
  \********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LogisticsShellComponent: () => (/* binding */ LogisticsShellComponent)
/* harmony export */ });
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../USER/header/header.component */ 36986);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _service_token_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../service/token.service */ 37074);







function LogisticsShellComponent_app_header_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "app-header", 5);
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("pickupWalletBranch", ctx_r0.pickupWalletBranch);
  }
}
function LogisticsShellComponent_aside_2_ng_container_11_Template(rf, ctx) {
  if (rf & 1) {
    const _r11 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerStart"](0);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "a", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_ng_container_11_Template_a_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r11);
      const ctx_r10 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r10.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "Company settings");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "a", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_ng_container_11_Template_a_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r11);
      const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r12.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4, "Monthly subscription");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "a", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_ng_container_11_Template_a_click_5_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r11);
      const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r13.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](6, "Branches & franchises");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](7, "a", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_ng_container_11_Template_a_click_7_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r11);
      const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r14.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](8, "Team & permissions");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementContainerEnd"]();
  }
}
function LogisticsShellComponent_aside_2_a_12_Template(rf, ctx) {
  if (rf & 1) {
    const _r16 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "a", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_a_12_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r16);
      const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r15.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Team & permissions");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function LogisticsShellComponent_aside_2_a_17_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "a", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_a_17_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r18);
      const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r17.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Parcel Booking");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function LogisticsShellComponent_aside_2_a_20_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "a", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_a_20_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r20);
      const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r19.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Own logistics");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function LogisticsShellComponent_aside_2_a_21_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "a", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_a_21_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r22);
      const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r21.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Reports");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function LogisticsShellComponent_aside_2_a_22_Template(rf, ctx) {
  if (rf & 1) {
    const _r24 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "a", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_a_22_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r24);
      const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r23.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Quota & allowance ledger");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function LogisticsShellComponent_aside_2_a_23_Template(rf, ctx) {
  if (rf & 1) {
    const _r26 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "a", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_a_23_Template_a_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r26);
      const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r25.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1, "Existing CRM reports \u2197");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
}
function LogisticsShellComponent_aside_2_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "aside")(1, "a", 6)(2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](7, "Logistics operations");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](8, "nav")(9, "a", 7);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_Template_a_click_9_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r28);
      const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r27.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](10, "Dashboard");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](11, LogisticsShellComponent_aside_2_ng_container_11_Template, 9, 0, "ng-container", 4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](12, LogisticsShellComponent_aside_2_a_12_Template, 2, 0, "a", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "a", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_Template_a_click_13_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r28);
      const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r29.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](14, "Courier services");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](15, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](16, "OPERATIONS");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](17, LogisticsShellComponent_aside_2_a_17_Template, 2, 0, "a", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](18, "a", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_Template_a_click_18_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r28);
      const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r30.menuOpen = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19, "Bookings & Tracking");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](20, LogisticsShellComponent_aside_2_a_20_Template, 2, 0, "a", 12);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](21, LogisticsShellComponent_aside_2_a_21_Template, 2, 0, "a", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](22, LogisticsShellComponent_aside_2_a_22_Template, 2, 0, "a", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](23, LogisticsShellComponent_aside_2_a_23_Template, 2, 0, "a", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](24, "div", 16)(25, "b");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](26);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](27, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](29, "button", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_aside_2_Template_button_click_29_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r28);
      const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r31.token.signOut());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](30, "Sign out \u2192");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("open", ctx_r1.menuOpen);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r1.initials);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]((ctx_r1.context == null ? null : ctx_r1.context.company == null ? null : ctx_r1.context.company.name) || "Company workspace");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.context == null ? null : ctx_r1.context.canManage);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !(ctx_r1.context == null ? null : ctx_r1.context.canManage) && (ctx_r1.context == null ? null : ctx_r1.context.canManageTeam));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.can("bookings"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.can("loading") || ctx_r1.can("delivery"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.can("reports"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.can("reports") || ctx_r1.can("team"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r1.can("reports"));
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]((ctx_r1.context == null ? null : ctx_r1.context.user == null ? null : ctx_r1.context.user.name) || "Company owner");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]((ctx_r1.context == null ? null : ctx_r1.context.user == null ? null : ctx_r1.context.user.roleLabel) || ctx_r1.token.roleLabel((ctx_r1.context == null ? null : ctx_r1.context.user == null ? null : ctx_r1.context.user.role) || "employee"));
  }
}
function LogisticsShellComponent_header_4_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](ctx_r32.context.quota.canBook ? "Unlimited bookings" : "Subscription inactive");
  }
}
function LogisticsShellComponent_header_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r34 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "header")(1, "button", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function LogisticsShellComponent_header_4_Template_button_click_1_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵrestoreView"](_r34);
      const ctx_r33 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵresetView"](ctx_r33.menuOpen = !ctx_r33.menuOpen);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](2, "\u2630");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](5, LogisticsShellComponent_header_4_span_5_Template, 2, 1, "span", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"]((ctx_r2.context == null ? null : ctx_r2.context.company == null ? null : ctx_r2.context.company.name) || "Workspace");
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx_r2.context == null ? null : ctx_r2.context.quota);
  }
}
const _c0 = ["*"];
class LogisticsShellComponent {
  constructor(token) {
    this.token = token;
    this.unifiedNavigation = false;
    this.menuOpen = false;
  }
  can(permission) {
    return !!this.context?.canManage || !!this.context?.user?.permissions?.includes(permission);
  }
  get initials() {
    return (this.context?.company?.name || 'Company').split(' ').slice(0, 2).map(x => x[0]).join('').toUpperCase();
  }
  static {
    this.ɵfac = function LogisticsShellComponent_Factory(t) {
      return new (t || LogisticsShellComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_service_token_service__WEBPACK_IMPORTED_MODULE_1__.TokenService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: LogisticsShellComponent,
      selectors: [["app-logistics-shell"]],
      inputs: {
        context: "context",
        unifiedNavigation: "unifiedNavigation",
        pickupWalletBranch: "pickupWalletBranch"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
      ngContentSelectors: _c0,
      decls: 7,
      vars: 5,
      consts: [[3, "pickupWalletBranch", 4, "ngIf"], [1, "logistics-layout"], [3, "open", 4, "ngIf"], [1, "content-area"], [4, "ngIf"], [3, "pickupWalletBranch"], ["routerLink", "/workspace/dashboard", 1, "brand"], ["routerLink", "/workspace/dashboard", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/team", 3, "click", 4, "ngIf"], ["routerLink", "/workspace/services", "routerLinkActive", "active", 3, "click"], ["routerLink", "/booking", "routerLinkActive", "active", 3, "click", 4, "ngIf"], ["routerLink", "/workspace/bookings", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/operations", "routerLinkActive", "active", 3, "click", 4, "ngIf"], ["routerLink", "/workspace/reports", "routerLinkActive", "active", 3, "click", 4, "ngIf"], ["routerLink", "/workspace/allowance", "routerLinkActive", "active", 3, "click", 4, "ngIf"], ["routerLink", "/reportsdashboard", 3, "click", 4, "ngIf"], [1, "account"], [3, "click"], ["routerLink", "/workspace/company", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/subscription", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/branches", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/team", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/team", 3, "click"], ["routerLink", "/booking", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/operations", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/reports", "routerLinkActive", "active", 3, "click"], ["routerLink", "/workspace/allowance", "routerLinkActive", "active", 3, "click"], ["routerLink", "/reportsdashboard", 3, "click"], ["type", "button", "aria-label", "Toggle navigation", 1, "menu-button", 3, "click"], ["class", "quota-pill", 4, "ngIf"], [1, "quota-pill"]],
      template: function LogisticsShellComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojectionDef"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](0, LogisticsShellComponent_app_header_0_Template, 1, 1, "app-header", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "div", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](2, LogisticsShellComponent_aside_2_Template, 31, 13, "aside", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](3, "div", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](4, LogisticsShellComponent_header_4_Template, 6, 2, "header", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](5, "main");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵprojection"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", ctx.unifiedNavigation);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵclassProp"]("unified-navigation", ctx.unifiedNavigation);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.unifiedNavigation);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngIf", !ctx.unifiedNavigation);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_3__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_3__.NgIf, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterLink, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterLinkActive, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  color: #273b30;\n  background: #f5f6f3;\n  min-height: 100vh;\n  font-family: system-ui, -apple-system, \"Segoe UI\", sans-serif;\n}\n\n.logistics-layout[_ngcontent-%COMP%] {\n  min-height: 100vh;\n}\n\naside[_ngcontent-%COMP%] {\n  width: 230px;\n  position: fixed;\n  inset: 0 auto 0 0;\n  padding: 26px 18px;\n  background: #fff;\n  border-right: 1px solid #e0e6da;\n  display: flex;\n  flex-direction: column;\n  z-index: 40;\n  overflow: auto;\n}\n\n.brand[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 10px;\n  align-items: center;\n  color: #2d4938;\n  text-decoration: none;\n}\n\n.brand[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 9px;\n  border: 1px solid #4f7456;\n  border-radius: 6px;\n  font-size: 12px;\n}\n\n.brand[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n}\n\naside[_ngcontent-%COMP%]    > small[_ngcontent-%COMP%] {\n  color: #8a9582;\n  font-size: 10px;\n  margin: 9px 0 25px 45px;\n}\n\nnav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  display: block;\n  padding: 10px 12px;\n  margin: 2px 0;\n  border-radius: 5px;\n  color: #6a7b60;\n  font-size: 12px;\n  text-decoration: none;\n}\n\nnav[_ngcontent-%COMP%]   a.active[_ngcontent-%COMP%], nav[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  background: #edf3e7;\n  color: #355539;\n}\n\nnav[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 9px;\n  color: #93a087;\n  letter-spacing: 1px;\n  margin: 22px 12px 10px;\n}\n\n.account[_ngcontent-%COMP%] {\n  margin-top: auto;\n  padding-top: 25px;\n  display: grid;\n  gap: 8px;\n  font-size: 11px;\n}\n\n.account[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #8c9782;\n}\n\n.account[_ngcontent-%COMP%]   button[_ngcontent-%COMP%] {\n  border: 0;\n  background: none;\n  text-align: left;\n  color: #49673d;\n  padding: 8px 0;\n}\n\n.content-area[_ngcontent-%COMP%] {\n  margin-left: 230px;\n}\n\nheader[_ngcontent-%COMP%] {\n  min-height: 70px;\n  border-bottom: 1px solid #dfe6d9;\n  padding: 18px 30px;\n  display: flex;\n  align-items: center;\n  justify-content: space-between;\n  background: #fff;\n  font-size: 12px;\n  color: #7b8b70;\n  gap: 12px;\n}\n\nmain[_ngcontent-%COMP%] {\n  padding: 30px;\n  max-width: 1450px;\n  margin: auto;\n}\n\n.quota-pill[_ngcontent-%COMP%] {\n  font-size: 10px;\n  border: 1px solid #dce7d3;\n  padding: 5px 9px;\n  border-radius: 5px;\n  background: #f7f9f2;\n}\n\n.menu-button[_ngcontent-%COMP%] {\n  display: none;\n}\n\n@media (max-width: 850px) {\n  aside[_ngcontent-%COMP%] {\n    transform: translateX(-100%);\n    transition: 0.2s;\n  }\n  aside.open[_ngcontent-%COMP%] {\n    transform: translateX(0);\n    box-shadow: 5px 0 30px rgba(23, 42, 25, 0.1333333333);\n  }\n  .content-area[_ngcontent-%COMP%] {\n    margin: 0;\n  }\n  .menu-button[_ngcontent-%COMP%] {\n    display: block;\n    background: #f3f6ed;\n    border: 1px solid #dce6d2;\n    border-radius: 4px;\n    padding: 5px 9px;\n  }\n  header[_ngcontent-%COMP%] {\n    padding: 14px 18px;\n  }\n  main[_ngcontent-%COMP%] {\n    padding: 23px 16px;\n  }\n  .quota-pill[_ngcontent-%COMP%] {\n    font-size: 9px;\n  }\n}\n@media print {\n  aside[_ngcontent-%COMP%], header[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .content-area[_ngcontent-%COMP%] {\n    margin: 0;\n  }\n  main[_ngcontent-%COMP%] {\n    padding: 0;\n  }\n}\n.unified-navigation[_ngcontent-%COMP%]   .content-area[_ngcontent-%COMP%] {\n  margin-left: 0;\n}\n\n.unified-navigation[_ngcontent-%COMP%]   main[_ngcontent-%COMP%] {\n  max-width: 1400px;\n  padding-top: 24px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvbG9naXN0aWNzL2xvZ2lzdGljcy1zaGVsbC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUFNLGNBQUE7RUFBYyxjQUFBO0VBQWMsbUJBQUE7RUFBbUIsaUJBQUE7RUFBaUIsNkRBQUE7QUFNdEU7O0FBTmdJO0VBQWtCLGlCQUFBO0FBVWxKOztBQVZtSztFQUFNLFlBQUE7RUFBWSxlQUFBO0VBQWUsaUJBQUE7RUFBaUIsa0JBQUE7RUFBa0IsZ0JBQUE7RUFBZ0IsK0JBQUE7RUFBK0IsYUFBQTtFQUFhLHNCQUFBO0VBQXNCLFdBQUE7RUFBVyxjQUFBO0FBdUJwVTs7QUF2QmtWO0VBQU8sYUFBQTtFQUFhLFNBQUE7RUFBUyxtQkFBQTtFQUFtQixjQUFBO0VBQWMscUJBQUE7QUErQmhaOztBQS9CcWE7RUFBWSxZQUFBO0VBQVkseUJBQUE7RUFBeUIsa0JBQUE7RUFBa0IsZUFBQTtBQXNDeGU7O0FBdEN1ZjtFQUFjLGVBQUE7QUEwQ3JnQjs7QUExQ29oQjtFQUFZLGNBQUE7RUFBYyxlQUFBO0VBQWUsdUJBQUE7QUFnRDdqQjs7QUFoRG9sQjtFQUFNLGNBQUE7RUFBYyxrQkFBQTtFQUFrQixhQUFBO0VBQWEsa0JBQUE7RUFBa0IsY0FBQTtFQUFjLGVBQUE7RUFBZSxxQkFBQTtBQTBEdHJCOztBQTFEMnNCO0VBQXlCLG1CQUFBO0VBQW1CLGNBQUE7QUErRHZ2Qjs7QUEvRHF3QjtFQUFTLGNBQUE7RUFBYyxjQUFBO0VBQWMsY0FBQTtFQUFjLG1CQUFBO0VBQW1CLHNCQUFBO0FBdUUzMEI7O0FBdkVpMkI7RUFBUyxnQkFBQTtFQUFnQixpQkFBQTtFQUFpQixhQUFBO0VBQWEsUUFBQTtFQUFRLGVBQUE7QUErRWg2Qjs7QUEvRSs2QjtFQUFlLGNBQUE7QUFtRjk3Qjs7QUFuRjQ4QjtFQUFnQixTQUFBO0VBQVMsZ0JBQUE7RUFBZ0IsZ0JBQUE7RUFBZ0IsY0FBQTtFQUFjLGNBQUE7QUEyRm5oQzs7QUEzRmlpQztFQUFjLGtCQUFBO0FBK0YvaUM7O0FBL0Zpa0M7RUFBTyxnQkFBQTtFQUFnQixnQ0FBQTtFQUFnQyxrQkFBQTtFQUFrQixhQUFBO0VBQWEsbUJBQUE7RUFBbUIsOEJBQUE7RUFBOEIsZ0JBQUE7RUFBZ0IsZUFBQTtFQUFlLGNBQUE7RUFBYyxTQUFBO0FBNEdydkM7O0FBNUc4dkM7RUFBSyxhQUFBO0VBQWEsaUJBQUE7RUFBaUIsWUFBQTtBQWtIanlDOztBQWxINnlDO0VBQVksZUFBQTtFQUFlLHlCQUFBO0VBQXlCLGdCQUFBO0VBQWdCLGtCQUFBO0VBQWtCLG1CQUFBO0FBMEhuNEM7O0FBMUhzNUM7RUFBYSxhQUFBO0FBOEhuNkM7O0FBOUhnN0M7RUFBd0I7SUFBTSw0QkFBQTtJQUE0QixnQkFBQTtFQW9JeCtDO0VBcEl1L0M7SUFBVyx3QkFBQTtJQUF3QixxREFBQTtFQXdJMWhEO0VBeEkwakQ7SUFBYyxTQUFBO0VBMkl4a0Q7RUEzSWlsRDtJQUFhLGNBQUE7SUFBYyxtQkFBQTtJQUFtQix5QkFBQTtJQUF5QixrQkFBQTtJQUFrQixnQkFBQTtFQWtKMXFEO0VBbEowckQ7SUFBTyxrQkFBQTtFQXFKanNEO0VBckptdEQ7SUFBSyxrQkFBQTtFQXdKeHREO0VBeEowdUQ7SUFBWSxjQUFBO0VBMkp0dkQ7QUFDRjtBQTVKdXdEO0VBQWE7SUFBYSxhQUFBO0VBZ0sveEQ7RUFoSzR5RDtJQUFjLFNBQUE7RUFtSzF6RDtFQW5LbTBEO0lBQUssVUFBQTtFQXNLeDBEO0FBQ0Y7QUFyS0E7RUFBa0MsY0FBQTtBQXdLbEM7O0FBeEtnRDtFQUF5QixpQkFBQTtFQUFpQixpQkFBQTtBQTZLMUYiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdHtkaXNwbGF5OmJsb2NrO2NvbG9yOiMyNzNiMzA7YmFja2dyb3VuZDojZjVmNmYzO21pbi1oZWlnaHQ6MTAwdmg7Zm9udC1mYW1pbHk6c3lzdGVtLXVpLC1hcHBsZS1zeXN0ZW0sJ1NlZ29lIFVJJyxzYW5zLXNlcmlmfS5sb2dpc3RpY3MtbGF5b3V0e21pbi1oZWlnaHQ6MTAwdmh9YXNpZGV7d2lkdGg6MjMwcHg7cG9zaXRpb246Zml4ZWQ7aW5zZXQ6MCBhdXRvIDAgMDtwYWRkaW5nOjI2cHggMThweDtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyLXJpZ2h0OjFweCBzb2xpZCAjZTBlNmRhO2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47ei1pbmRleDo0MDtvdmVyZmxvdzphdXRvfS5icmFuZHtkaXNwbGF5OmZsZXg7Z2FwOjEwcHg7YWxpZ24taXRlbXM6Y2VudGVyO2NvbG9yOiMyZDQ5Mzg7dGV4dC1kZWNvcmF0aW9uOm5vbmV9LmJyYW5kIHNwYW57cGFkZGluZzo5cHg7Ym9yZGVyOjFweCBzb2xpZCAjNGY3NDU2O2JvcmRlci1yYWRpdXM6NnB4O2ZvbnQtc2l6ZToxMnB4fS5icmFuZCBzdHJvbmd7Zm9udC1zaXplOjE1cHh9YXNpZGU+c21hbGx7Y29sb3I6IzhhOTU4Mjtmb250LXNpemU6MTBweDttYXJnaW46OXB4IDAgMjVweCA0NXB4fW5hdiBhe2Rpc3BsYXk6YmxvY2s7cGFkZGluZzoxMHB4IDEycHg7bWFyZ2luOjJweCAwO2JvcmRlci1yYWRpdXM6NXB4O2NvbG9yOiM2YTdiNjA7Zm9udC1zaXplOjEycHg7dGV4dC1kZWNvcmF0aW9uOm5vbmV9bmF2IGEuYWN0aXZlLG5hdiBhOmhvdmVye2JhY2tncm91bmQ6I2VkZjNlNztjb2xvcjojMzU1NTM5fW5hdj5zcGFue2Rpc3BsYXk6YmxvY2s7Zm9udC1zaXplOjlweDtjb2xvcjojOTNhMDg3O2xldHRlci1zcGFjaW5nOjFweDttYXJnaW46MjJweCAxMnB4IDEwcHh9LmFjY291bnR7bWFyZ2luLXRvcDphdXRvO3BhZGRpbmctdG9wOjI1cHg7ZGlzcGxheTpncmlkO2dhcDo4cHg7Zm9udC1zaXplOjExcHh9LmFjY291bnQgc21hbGx7Y29sb3I6IzhjOTc4Mn0uYWNjb3VudCBidXR0b257Ym9yZGVyOjA7YmFja2dyb3VuZDpub25lO3RleHQtYWxpZ246bGVmdDtjb2xvcjojNDk2NzNkO3BhZGRpbmc6OHB4IDB9LmNvbnRlbnQtYXJlYXttYXJnaW4tbGVmdDoyMzBweH1oZWFkZXJ7bWluLWhlaWdodDo3MHB4O2JvcmRlci1ib3R0b206MXB4IHNvbGlkICNkZmU2ZDk7cGFkZGluZzoxOHB4IDMwcHg7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6c3BhY2UtYmV0d2VlbjtiYWNrZ3JvdW5kOiNmZmY7Zm9udC1zaXplOjEycHg7Y29sb3I6IzdiOGI3MDtnYXA6MTJweH1tYWlue3BhZGRpbmc6MzBweDttYXgtd2lkdGg6MTQ1MHB4O21hcmdpbjphdXRvfS5xdW90YS1waWxse2ZvbnQtc2l6ZToxMHB4O2JvcmRlcjoxcHggc29saWQgI2RjZTdkMztwYWRkaW5nOjVweCA5cHg7Ym9yZGVyLXJhZGl1czo1cHg7YmFja2dyb3VuZDojZjdmOWYyfS5tZW51LWJ1dHRvbntkaXNwbGF5Om5vbmV9QG1lZGlhKG1heC13aWR0aDo4NTBweCl7YXNpZGV7dHJhbnNmb3JtOnRyYW5zbGF0ZVgoLTEwMCUpO3RyYW5zaXRpb246LjJzfWFzaWRlLm9wZW57dHJhbnNmb3JtOnRyYW5zbGF0ZVgoMCk7Ym94LXNoYWRvdzo1cHggMCAzMHB4ICMxNzJhMTkyMn0uY29udGVudC1hcmVhe21hcmdpbjowfS5tZW51LWJ1dHRvbntkaXNwbGF5OmJsb2NrO2JhY2tncm91bmQ6I2YzZjZlZDtib3JkZXI6MXB4IHNvbGlkICNkY2U2ZDI7Ym9yZGVyLXJhZGl1czo0cHg7cGFkZGluZzo1cHggOXB4fWhlYWRlcntwYWRkaW5nOjE0cHggMThweH1tYWlue3BhZGRpbmc6MjNweCAxNnB4fS5xdW90YS1waWxse2ZvbnQtc2l6ZTo5cHh9fUBtZWRpYSBwcmludHthc2lkZSxoZWFkZXJ7ZGlzcGxheTpub25lfS5jb250ZW50LWFyZWF7bWFyZ2luOjB9bWFpbntwYWRkaW5nOjB9fVxuXHJcbi51bmlmaWVkLW5hdmlnYXRpb24gLmNvbnRlbnQtYXJlYXttYXJnaW4tbGVmdDowfS51bmlmaWVkLW5hdmlnYXRpb24gbWFpbnttYXgtd2lkdGg6MTQwMHB4O3BhZGRpbmctdG9wOjI0cHh9Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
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
//# sourceMappingURL=default-src_app_logistics_logistics-shell_component_ts-src_app_shared_domestic-phone_directive_ts.js.map