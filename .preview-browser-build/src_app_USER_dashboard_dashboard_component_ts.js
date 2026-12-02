"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_USER_dashboard_dashboard_component_ts"],{

/***/ 92338:
/*!*******************************************************!*\
  !*** ./src/app/USER/dashboard/dashboard.component.ts ***!
  \*******************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardComponent: () => (/* binding */ DashboardComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 98445);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 59400);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 49923);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../header/header.component */ 36986);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_token_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/token.service */ 37074);













function DashboardComponent_p_51_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function DashboardComponent_p_51_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r18);
      const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r17.loadStatus());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Retry");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", ctx_r0.statusError, " ");
  }
}
function DashboardComponent_p_94_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r1.dateError);
  }
}
function DashboardComponent_p_106_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Loading sales summary\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DashboardComponent_p_107_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function DashboardComponent_p_107_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r20);
      const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r19.loadSales());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Retry");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", ctx_r3.salesError, " ");
  }
}
function DashboardComponent_p_108_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "No sales records for this date.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DashboardComponent_div_109_tr_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "tr")(1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](8, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](14, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](17, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const row_r22 = ctx.$implicit;
    const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](row_r22.pickUpBranchName || "Unassigned");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](5, 6, ctx_r21.n(row_r22.paid)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](8, 8, ctx_r21.n(row_r22.toPay)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](11, 10, ctx_r21.n(row_r22.credit)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](14, 12, ctx_r21.n(row_r22.FOC)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](17, 14, ctx_r21.n(row_r22.CLR)));
  }
}
function DashboardComponent_div_109_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 44)(1, "table")(2, "thead")(3, "tr")(4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Paid");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "To pay");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "Credit");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](13, "FOC");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, "Other charges");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](17, DashboardComponent_div_109_tr_17_Template, 18, 16, "tr", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r5.sales);
  }
}
function DashboardComponent_p_117_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Loading\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DashboardComponent_p_118_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r7.salesError ? "Sales data unavailable." : "No sales to display.");
  }
}
function DashboardComponent_div_119_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 47)(1, "div")(2, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](6, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "div", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](8, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const type_r24 = ctx.$implicit;
    const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](type_r24.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](6, 6, ctx_r23.share(type_r24.key), "1.0-1"), "%");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵstyleProp"]("width", ctx_r23.share(type_r24.key), "%")("background", type_r24.color);
  }
}
function DashboardComponent_div_119_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](1, DashboardComponent_div_119_div_1_Template, 9, 9, "div", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r8.salesTypes);
  }
}
function DashboardComponent_p_130_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Loading branch status\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DashboardComponent_p_131_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "No shipment activity yet.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DashboardComponent_p_132_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r11.statusError);
  }
}
function DashboardComponent_div_133_tr_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "tr")(1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](8, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](11, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "td")(13, "span", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](15, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](18, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](19, "td")(20, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](22, "number");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const row_r26 = ctx.$implicit;
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](row_r26.branch || "Unassigned");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](5, 7, ctx_r25.n(row_r26.booking)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](8, 9, ctx_r25.n(row_r26.loading)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](11, 11, ctx_r25.n(row_r26.unloading)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](15, 13, ctx_r25.n(row_r26.delivered)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](18, 15, ctx_r25.n(row_r26.missing)));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](22, 17, ctx_r25.n(row_r26.total)));
  }
}
function DashboardComponent_div_133_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 44)(1, "table")(2, "thead")(3, "tr")(4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Booked");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Loaded");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "Unloaded");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](13, "Delivered");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, "Missing");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17, "Total");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](19, DashboardComponent_div_133_tr_19_Template, 23, 19, "tr", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r12.statuses);
  }
}
function DashboardComponent_p_147_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Loading accounts\u2026");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DashboardComponent_p_148_Template(rf, ctx) {
  if (rf & 1) {
    const _r28 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "button", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function DashboardComponent_p_148_Template_button_click_2_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r28);
      const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r27.loadAccounts());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Retry");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("", ctx_r14.accountError, " ");
  }
}
function DashboardComponent_p_149_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "No account records for this date.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function DashboardComponent_div_150_tr_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "tr")(1, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](5, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const row_r30 = ctx.$implicit;
    const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](row_r30.senderName || row_r30.pickUpBranchname || row_r30.pickUpBranchName || "Unassigned");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind4"](5, 2, ctx_r29.n(row_r30.grandTotal), "INR", "symbol", "1.2-2"));
  }
}
function DashboardComponent_div_150_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 44)(1, "table")(2, "thead")(3, "tr")(4, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Amount");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](9, DashboardComponent_div_150_tr_9_Template, 6, 7, "tr", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "tfoot")(11, "tr")(12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](13, "Total");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](16, "currency");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r16.accountType === "party" ? "Party" : "Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r16.accounts);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind4"](16, 3, ctx_r16.totalAmount, "INR", "symbol", "1.2-2"));
  }
}
class DashboardComponent {
  totals(rows, keys) {
    const totals = {};
    for (const key of keys) totals[key] = 0;
    for (const row of rows) for (const key of keys) totals[key] += this.n(row[key]);
    return totals;
  }
  constructor(http, token) {
    this.http = http;
    this.token = token;
    this.today = this.localDate(new Date());
    this.date = this.today;
    this.sales = [];
    this.statuses = [];
    this.accounts = [];
    this.salesLoading = true;
    this.statusLoading = true;
    this.accountLoading = true;
    this.salesError = '';
    this.statusError = '';
    this.accountError = '';
    this.dateError = '';
    this.accountType = 'party';
    this.totalAmount = 0;
    this.salesTypes = [{
      key: 'paid',
      label: 'Paid',
      color: '#2563eb'
    }, {
      key: 'toPay',
      label: 'To pay',
      color: '#d98b19'
    }, {
      key: 'credit',
      label: 'Credit',
      color: '#805ad5'
    }, {
      key: 'FOC',
      label: 'Free of cost',
      color: '#159875'
    }];
    this.salesTotals = {};
    this.statusTotals = {};
    this.salesTotal = 0;
  }
  report(endpoint, key, date) {
    const fetchPage = page => {
      const url = src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.baseUrl.replace(/\/+$/, '') + '/booking/' + endpoint;
      const options = {
        headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpHeaders({
          Authorization: 'Bearer ' + this.token.getToken()
        }),
        params: {
          page: String(page),
          limit: '100'
        }
      };
      return date ? this.http.post(url, {
        date
      }, options) : this.http.get(url, options);
    };
    return fetchPage(1).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.expand)(res => {
      const pagination = res.pagination;
      if (!pagination?.hasNextPage) return rxjs__WEBPACK_IMPORTED_MODULE_6__.EMPTY;
      if (!Number.isInteger(pagination.nextPage) || pagination.nextPage <= pagination.page) {
        throw new Error('Report pagination did not advance');
      }
      return fetchPage(pagination.nextPage);
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.reduce)((all, res) => {
      const rows = Array.isArray(res) ? res : res[key] || res.data?.[key] || [];
      for (const row of rows) all[key].push(row);
      return {
        ...res,
        [key]: all[key]
      };
    }, {
      [key]: []
    }));
  }
  localDate(d) {
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  }
  ngOnInit() {
    this.refresh();
  }
  ngOnDestroy() {
    this.salesRequest?.unsubscribe();
    this.statusRequest?.unsubscribe();
    this.accountRequest?.unsubscribe();
  }
  n(value) {
    const n = Number(value);
    return Number.isFinite(n) ? n : 0;
  }
  sum(key) {
    return this.statusTotals[key] || 0;
  }
  salesSum(key) {
    return this.salesTotals[key] || 0;
  }
  share(key) {
    return this.salesTotal ? this.salesSum(key) / this.salesTotal * 100 : 0;
  }
  refresh() {
    this.loadDate();
    this.loadStatus();
  }
  loadDate() {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(this.date) || this.date > this.today) {
      this.dateError = 'Choose a valid date up to today.';
      return;
    }
    this.dateError = '';
    this.loadSales();
    this.loadAccounts();
  }
  payload() {
    return {
      date: this.date.split('-').reverse().join('-')
    };
  }
  loadSales() {
    this.salesRequest?.unsubscribe();
    this.salesLoading = true;
    this.salesError = '';
    this.sales = [];
    this.salesTotals = {};
    this.salesTotal = 0;
    this.salesRequest = this.report('sales-summary-branchwise', 'data', this.payload().date).subscribe({
      next: res => {
        this.sales = Array.isArray(res) ? res : res.data || [];
        this.salesTotals = this.totals(this.sales, this.salesTypes.map(type => type.key));
        this.salesTotal = Object.values(this.salesTotals).reduce((total, value) => total + value, 0);
        this.salesLoading = false;
      },
      error: err => {
        this.salesLoading = false;
        if (err.status !== 404) this.salesError = 'Sales summary could not be loaded.';
      }
    });
  }
  loadStatus() {
    this.statusRequest?.unsubscribe();
    this.statusLoading = true;
    this.statusError = '';
    this.statuses = [];
    this.statusTotals = {};
    this.statusRequest = this.report('status-wise-summary', 'branchwiseStatus').subscribe({
      next: res => {
        this.statuses = res.branchwiseStatus || res.data?.branchwiseStatus || [];
        this.statusTotals = this.totals(this.statuses, ['booking', 'loading', 'unloading', 'delivered']);
        this.statusLoading = false;
      },
      error: err => {
        this.statusLoading = false;
        if (err.status !== 404) this.statusError = 'Shipment status could not be loaded.';
      }
    });
  }
  loadAccounts() {
    this.accountRequest?.unsubscribe();
    this.accountLoading = true;
    this.accountError = '';
    this.accounts = [];
    this.totalAmount = 0;
    const request = this.accountType === 'party' ? this.report('acparty-account', 'parties', this.payload().date) : this.report('branch-account', 'branchwise', this.payload().date);
    this.accountRequest = request.subscribe({
      next: res => {
        this.accounts = res.parties || res.branchwise || res.data?.branchwise || [];
        this.totalAmount = this.n(res.totalAmount ?? res.data?.totalAmount);
        this.accountLoading = false;
      },
      error: err => {
        this.accountLoading = false;
        if (err.status !== 404) this.accountError = 'Account summary could not be loaded.';
      }
    });
  }
  static {
    this.ɵfac = function DashboardComponent_Factory(t) {
      return new (t || DashboardComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_service_token_service__WEBPACK_IMPORTED_MODULE_2__.TokenService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: DashboardComponent,
      selectors: [["app-dashboard"]],
      hostAttrs: [1, "company-dashboard-page"],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
      decls: 151,
      vars: 43,
      consts: [[1, "dashboard"], [1, "page-heading"], [1, "eyebrow"], [1, "button", "secondary", 3, "disabled", "click"], ["aria-hidden", "true", 1, "pi", "pi-refresh"], ["aria-label", "Quick actions", 1, "quick-actions"], ["routerLink", "/booking"], [1, "action-icon", "blue"], [1, "pi", "pi-plus"], [1, "pi", "pi-arrow-up-right"], ["routerLink", "/parcelloading"], [1, "action-icon", "amber"], [1, "pi", "pi-truck"], ["routerLink", "/parcelunloading"], [1, "action-icon", "violet"], [1, "pi", "pi-box"], ["routerLink", "/parcel-delivery"], [1, "action-icon", "green"], [1, "pi", "pi-check-circle"], [1, "section-heading"], ["class", "notice error", "role", "alert", 4, "ngIf"], ["aria-label", "Shipment totals", 1, "stats"], [1, "stat-label"], [1, "delivered"], [1, "date-toolbar"], ["for", "dashboard-date"], ["id", "dashboard-date", "type", "date", 3, "ngModel", "max", "ngModelChange", "change"], [1, "report-grid"], [1, "panel"], [1, "panel-heading"], ["routerLink", "/reports"], [1, "pi", "pi-arrow-right"], ["class", "empty", "role", "status", 4, "ngIf"], ["class", "empty", 4, "ngIf"], ["class", "table-scroll", 4, "ngIf"], [1, "panel", "mix"], [4, "ngIf"], ["routerLink", "/createbranch"], ["class", "notice error", 4, "ngIf"], ["role", "group", "aria-label", "Account type", 1, "tabs"], [3, "click"], ["role", "alert", 1, "notice", "error"], ["role", "status", 1, "empty"], [1, "empty"], [1, "table-scroll"], [4, "ngFor", "ngForOf"], ["class", "mix-row", 4, "ngFor", "ngForOf"], [1, "mix-row"], [1, "bar"], [1, "notice", "error"], [1, "badge-success"]],
      template: function DashboardComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "main", 0)(2, "header", 1)(3, "div")(4, "span", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "ADMIN PANEL");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Operations overview");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Your shipments, branches and accounts in one place.");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "button", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function DashboardComponent_Template_button_click_10_listener() {
            return ctx.refresh();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](11, "i", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, " Refresh");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "nav", 5)(14, "a", 6)(15, "span", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](16, "i", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](18, "New booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](19, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](20, "Create a shipment");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](21, "i", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](22, "a", 10)(23, "span", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](24, "i", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](25, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](26, "Loading");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](28, "Dispatch shipments");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](29, "i", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](30, "a", 13)(31, "span", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](32, "i", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](33, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](34, "Unloading");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](35, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](36, "Receive shipments");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](37, "i", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](38, "a", 16)(39, "span", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](40, "i", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](41, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](42, "Delivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](43, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](44, "Complete a delivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](45, "i", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](46, "div", 19)(47, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](48, "Shipment status");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](49, "span");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](50, "All-time \u00B7 across your branches");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](51, DashboardComponent_p_51_Template, 4, 1, "p", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](52, "section", 21)(53, "article")(54, "span", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](55, "Booked");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](56, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](57);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](58, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](59, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](60, "Awaiting dispatch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](61, "article")(62, "span", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](63, "Loaded");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](64, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](65);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](66, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](67, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](68, "In the loading stage");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](69, "article")(70, "span", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](71, "Unloaded");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](72, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](73);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](74, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](75, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](76, "Received at branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](77, "article", 23)(78, "span", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](79, "Delivered");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](80, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](81);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](82, "number");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](83, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](84, "Completed shipments");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](85, "section", 24)(86, "div")(87, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](88, "Daily performance");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](89, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](90, "Sales and accounts for the selected date.");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](91, "label", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](92, "Report date ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](93, "input", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function DashboardComponent_Template_input_ngModelChange_93_listener($event) {
            return ctx.date = $event;
          })("change", function DashboardComponent_Template_input_change_93_listener() {
            return ctx.loadDate();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](94, DashboardComponent_p_94_Template, 2, 1, "p", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](95, "div", 27)(96, "section", 28)(97, "div", 29)(98, "div")(99, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](100, "Branch sales summary");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](101, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](102, "Booking types by pickup branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](103, "a", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](104, "View reports ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](105, "i", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](106, DashboardComponent_p_106_Template, 2, 0, "p", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](107, DashboardComponent_p_107_Template, 4, 1, "p", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](108, DashboardComponent_p_108_Template, 2, 0, "p", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](109, DashboardComponent_div_109_Template, 18, 1, "div", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](110, "section", 35)(111, "div", 29)(112, "div")(113, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](114, "Sales mix");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](115, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](116, "Share by booking type");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](117, DashboardComponent_p_117_Template, 2, 0, "p", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](118, DashboardComponent_p_118_Template, 2, 1, "p", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](119, DashboardComponent_div_119_Template, 2, 1, "div", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](120, "section", 28)(121, "div", 29)(122, "div")(123, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](124, "Branch shipment status");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](125, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](126, "Current operational stages across all branches");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](127, "a", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](128, "Manage branches ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](129, "i", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](130, DashboardComponent_p_130_Template, 2, 0, "p", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](131, DashboardComponent_p_131_Template, 2, 0, "p", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](132, DashboardComponent_p_132_Template, 2, 1, "p", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](133, DashboardComponent_div_133_Template, 20, 1, "div", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](134, "section", 28)(135, "div", 29)(136, "div")(137, "h2");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](138, "Account summary");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](139, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](140);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](141, "date");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](142, "div", 39)(143, "button", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function DashboardComponent_Template_button_click_143_listener() {
            ctx.accountType = "party";
            return ctx.loadAccounts();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](144, "A/C party");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](145, "button", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function DashboardComponent_Template_button_click_145_listener() {
            ctx.accountType = "branch";
            return ctx.loadAccounts();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](146, "Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](147, DashboardComponent_p_147_Template, 2, 0, "p", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](148, DashboardComponent_p_148_Template, 4, 1, "p", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](149, DashboardComponent_p_149_Template, 2, 0, "p", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](150, DashboardComponent_div_150_Template, 17, 8, "div", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.salesLoading || ctx.statusLoading || ctx.accountLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](41);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.statusError);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-busy", ctx.statusLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.statusLoading || ctx.statusError ? "\u2014" : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](58, 32, ctx.sum("booking")));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.statusLoading || ctx.statusError ? "\u2014" : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](66, 34, ctx.sum("loading")));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.statusLoading || ctx.statusError ? "\u2014" : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](74, 36, ctx.sum("unloading")));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.statusLoading || ctx.statusError ? "\u2014" : _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](82, 38, ctx.sum("delivered")));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.date)("max", ctx.today);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.dateError);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](12);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.salesLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.salesError);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.salesLoading && !ctx.salesError && !ctx.sales.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.salesLoading && !ctx.salesError && ctx.sales.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.salesLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.salesLoading && (ctx.salesError || !ctx.salesTotal));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.salesLoading && !ctx.salesError && ctx.salesTotal);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.statusLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.statusLoading && !ctx.statusError && !ctx.statuses.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.statusError);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.statusLoading && !ctx.statusError && ctx.statuses.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"]("Amounts for ", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](141, 40, ctx.date, "dd MMM yyyy"), "");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("active", ctx.accountType === "party");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-pressed", ctx.accountType === "party");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵclassProp"]("active", ctx.accountType === "branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵattribute"]("aria-pressed", ctx.accountType === "branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.accountLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.accountError);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.accountLoading && !ctx.accountError && !ctx.accounts.length);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.accountLoading && !ctx.accountError && ctx.accounts.length);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_8__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_8__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_8__.DecimalPipe, _angular_common__WEBPACK_IMPORTED_MODULE_8__.CurrencyPipe, _angular_common__WEBPACK_IMPORTED_MODULE_8__.DatePipe, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgModel, _angular_router__WEBPACK_IMPORTED_MODULE_10__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_10__.RouterLink, _header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100vh;\n  background: #f5f7fb;\n  color: #1c2e49;\n  font-family: Arial, sans-serif;\n}\n\n*[_ngcontent-%COMP%] {\n  box-sizing: border-box;\n}\n\n.dashboard[_ngcontent-%COMP%] {\n  max-width: 1440px;\n  margin: 0 auto;\n  padding: 32px clamp(16px, 3vw, 44px) 48px;\n}\n\n.page-heading[_ngcontent-%COMP%], .section-heading[_ngcontent-%COMP%], .date-toolbar[_ngcontent-%COMP%], .panel-heading[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 18px;\n}\n\n.page-heading[_ngcontent-%COMP%] {\n  margin-bottom: 28px;\n}\n\n.eyebrow[_ngcontent-%COMP%] {\n  font-size: 10px;\n  font-weight: 700;\n  color: #62799b;\n  letter-spacing: 1.8px;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-size: 29px;\n  letter-spacing: -0.8px;\n  margin: 8px 0;\n}\n\nh2[_ngcontent-%COMP%] {\n  font-size: 16px;\n  font-weight: 700;\n  margin: 0;\n}\n\np[_ngcontent-%COMP%] {\n  font-size: 13px;\n  color: #718096;\n  margin: 8px 0 0;\n  line-height: 1.6;\n}\n\na[_ngcontent-%COMP%] {\n  text-decoration: none;\n  color: #245d9d;\n}\n\nbutton[_ngcontent-%COMP%], input[_ngcontent-%COMP%] {\n  font: inherit;\n}\n\nbutton[_ngcontent-%COMP%], a[_ngcontent-%COMP%], input[_ngcontent-%COMP%] {\n  outline-offset: 4px;\n}\n\nbutton[_ngcontent-%COMP%] {\n  cursor: pointer;\n}\n\n.button[_ngcontent-%COMP%] {\n  display: inline-flex;\n  gap: 8px;\n  align-items: center;\n  border: 1px solid #dce4ef;\n  background: #fff;\n  padding: 11px 16px;\n  border-radius: 9px;\n  font-size: 12px;\n  color: #334d70;\n}\n\n.button[_ngcontent-%COMP%]:disabled {\n  opacity: 0.5;\n  cursor: wait;\n}\n\n.quick-actions[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  margin-bottom: 30px;\n}\n\n.quick-actions[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  background: #fff;\n  border: 1px solid #e4eaf2;\n  border-radius: 13px;\n  padding: 18px;\n  color: #203854;\n  transition: transform 0.15s, box-shadow 0.15s;\n}\n\n.quick-actions[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%]:hover {\n  transform: translateY(-2px);\n  box-shadow: 0 6px 20px rgba(21, 49, 86, 0.0470588235);\n}\n\n.quick-actions[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%]:nth-child(2) {\n  font-weight: 700;\n  font-size: 13px;\n  flex: 1;\n}\n\n.quick-actions[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  color: #8090a5;\n  font-weight: 400;\n  margin-top: 5px;\n}\n\n.quick-actions[_ngcontent-%COMP%]    > a[_ngcontent-%COMP%]    > .pi[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #8a9ab0;\n}\n\n.action-icon[_ngcontent-%COMP%] {\n  display: grid;\n  place-items: center;\n  width: 42px;\n  height: 42px;\n  border-radius: 11px;\n}\n\n.blue[_ngcontent-%COMP%] {\n  background: #eaf1ff;\n  color: #2563eb;\n}\n\n.amber[_ngcontent-%COMP%] {\n  background: #fff4e2;\n  color: #be7a12;\n}\n\n.violet[_ngcontent-%COMP%] {\n  background: #f1ebff;\n  color: #805ad5;\n}\n\n.green[_ngcontent-%COMP%] {\n  background: #e7f7ef;\n  color: #159875;\n}\n\n.section-heading[_ngcontent-%COMP%] {\n  margin-bottom: 14px;\n}\n\n.section-heading[_ngcontent-%COMP%]    > span[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #8090a5;\n}\n\n.stats[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(4, 1fr);\n  gap: 16px;\n  margin-bottom: 30px;\n}\n\n.stats[_ngcontent-%COMP%]   article[_ngcontent-%COMP%] {\n  padding: 21px 23px;\n  background: #fff;\n  border: 1px solid #e4eaf2;\n  border-radius: 13px;\n}\n\n.stat-label[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #60738c;\n}\n\n.stats[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 31px;\n  letter-spacing: -1px;\n  margin: 12px 0 9px;\n}\n\n.stats[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #8a98aa;\n}\n\n.stats[_ngcontent-%COMP%]   .delivered[_ngcontent-%COMP%] {\n  background: #17477e;\n  color: white;\n  border-color: #17477e;\n}\n\n.stats[_ngcontent-%COMP%]   .delivered[_ngcontent-%COMP%]   .stat-label[_ngcontent-%COMP%], .stats[_ngcontent-%COMP%]   .delivered[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  color: #c4d7ed;\n}\n\n.date-toolbar[_ngcontent-%COMP%] {\n  padding: 2px 0 20px;\n}\n\n.date-toolbar[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 12px;\n  font-size: 12px;\n  color: #60738c;\n}\n\n.date-toolbar[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  padding: 10px 12px;\n  border: 1px solid #dce4ef;\n  border-radius: 8px;\n  background: #fff;\n  color: #334d70;\n  min-width: 150px;\n}\n\n.report-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: minmax(0, 2fr) minmax(260px, 1fr);\n  gap: 20px;\n}\n\n.panel[_ngcontent-%COMP%] {\n  min-width: 0;\n  background: #fff;\n  border: 1px solid #e4eaf2;\n  border-radius: 13px;\n  margin-bottom: 20px;\n  overflow: hidden;\n}\n\n.panel-heading[_ngcontent-%COMP%] {\n  padding: 22px 24px;\n  border-bottom: 1px solid #eef1f6;\n}\n\n.panel-heading[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  font-size: 11px;\n  margin-top: 6px;\n}\n\n.panel-heading[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  font-size: 11px;\n  white-space: nowrap;\n}\n\n.panel-heading[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  font-size: 10px;\n  margin-left: 5px;\n}\n\n.table-scroll[_ngcontent-%COMP%] {\n  overflow: auto;\n  max-height: 420px;\n}\n\ntable[_ngcontent-%COMP%] {\n  border-collapse: collapse;\n  width: 100%;\n  font-size: 12px;\n  white-space: nowrap;\n  text-align: left;\n}\n\nth[_ngcontent-%COMP%] {\n  background: #f8fafd;\n  color: #76859b;\n  font-size: 10px;\n  text-transform: uppercase;\n  letter-spacing: 0.4px;\n  font-weight: 600;\n  position: sticky;\n  top: 0;\n}\n\ntd[_ngcontent-%COMP%], th[_ngcontent-%COMP%] {\n  padding: 15px 24px;\n  border-bottom: 1px solid #edf1f6;\n}\n\ntd[_ngcontent-%COMP%]:not(:first-child), th[_ngcontent-%COMP%]:not(:first-child) {\n  text-align: right;\n}\n\ntd[_ngcontent-%COMP%]:first-child {\n  font-weight: 600;\n  color: #334d70;\n}\n\ntbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:hover {\n  background: #f9fbfe;\n}\n\ntfoot[_ngcontent-%COMP%]   td[_ngcontent-%COMP%], tfoot[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  background: #f8fafd;\n  font-weight: 700;\n}\n\n.badge-success[_ngcontent-%COMP%] {\n  display: inline-block;\n  padding: 4px 10px;\n  border-radius: 5px;\n  background: #e9f7f0;\n  color: #20835f;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvVVNFUi9kYXNoYm9hcmQvZGFzaGJvYXJkLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQU0sY0FBQTtFQUFjLGlCQUFBO0VBQWlCLG1CQUFBO0VBQW1CLGNBQUE7RUFBYyw4QkFBQTtBQU10RTs7QUFObUc7RUFBRSxzQkFBQTtBQVVyRzs7QUFWMkg7RUFBVyxpQkFBQTtFQUFpQixjQUFBO0VBQWMseUNBQUE7QUFnQnJLOztBQWhCNE07RUFBNEQsYUFBQTtFQUFhLDhCQUFBO0VBQThCLG1CQUFBO0VBQW1CLFNBQUE7QUF1QnRVOztBQXZCK1U7RUFBYyxtQkFBQTtBQTJCN1Y7O0FBM0JnWDtFQUFTLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixjQUFBO0VBQWMscUJBQUE7QUFrQ3RhOztBQWxDMmI7RUFBRyxlQUFBO0VBQWUsc0JBQUE7RUFBcUIsYUFBQTtBQXdDbGU7O0FBeEMrZTtFQUFHLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixTQUFBO0FBOENqaEI7O0FBOUMwaEI7RUFBRSxlQUFBO0VBQWUsY0FBQTtFQUFjLGVBQUE7RUFBZSxnQkFBQTtBQXFEeGtCOztBQXJEd2xCO0VBQUUscUJBQUE7RUFBcUIsY0FBQTtBQTBEL21COztBQTFENm5CO0VBQWEsYUFBQTtBQThEMW9COztBQTlEdXBCO0VBQWUsbUJBQUE7QUFrRXRxQjs7QUFsRXlyQjtFQUFPLGVBQUE7QUFzRWhzQjs7QUF0RStzQjtFQUFRLG9CQUFBO0VBQW9CLFFBQUE7RUFBUSxtQkFBQTtFQUFtQix5QkFBQTtFQUF5QixnQkFBQTtFQUFnQixrQkFBQTtFQUFrQixrQkFBQTtFQUFrQixlQUFBO0VBQWUsY0FBQTtBQWtGbDJCOztBQWxGZzNCO0VBQWlCLFlBQUE7RUFBVyxZQUFBO0FBdUY1NEI7O0FBdkZ3NUI7RUFBZSxhQUFBO0VBQWEscUNBQUE7RUFBb0MsU0FBQTtFQUFTLG1CQUFBO0FBOEZqK0I7O0FBOUZvL0I7RUFBaUIsYUFBQTtFQUFhLG1CQUFBO0VBQW1CLFNBQUE7RUFBUyxnQkFBQTtFQUFnQix5QkFBQTtFQUF5QixtQkFBQTtFQUFtQixhQUFBO0VBQWEsY0FBQTtFQUFjLDZDQUFBO0FBMEdyb0M7O0FBMUcrcUM7RUFBdUIsMkJBQUE7RUFBMkIscURBQUE7QUErR2p1Qzs7QUEvR2l3QztFQUFtQyxnQkFBQTtFQUFnQixlQUFBO0VBQWUsT0FBQTtBQXFIbjBDOztBQXJIMDBDO0VBQXFCLGNBQUE7RUFBYyxlQUFBO0VBQWUsY0FBQTtFQUFjLGdCQUFBO0VBQWdCLGVBQUE7QUE2SDE1Qzs7QUE3SHk2QztFQUFxQixlQUFBO0VBQWUsY0FBQTtBQWtJNzhDOztBQWxJMjlDO0VBQWEsYUFBQTtFQUFhLG1CQUFBO0VBQW1CLFdBQUE7RUFBVyxZQUFBO0VBQVksbUJBQUE7QUEwSS9oRDs7QUExSWtqRDtFQUFNLG1CQUFBO0VBQW1CLGNBQUE7QUErSTNrRDs7QUEvSXlsRDtFQUFPLG1CQUFBO0VBQW1CLGNBQUE7QUFvSm5uRDs7QUFwSmlvRDtFQUFRLG1CQUFBO0VBQW1CLGNBQUE7QUF5SjVwRDs7QUF6SjBxRDtFQUFPLG1CQUFBO0VBQW1CLGNBQUE7QUE4SnBzRDs7QUE5Smt0RDtFQUFpQixtQkFBQTtBQWtLbnVEOztBQWxLc3ZEO0VBQXNCLGVBQUE7RUFBZSxjQUFBO0FBdUszeEQ7O0FBdkt5eUQ7RUFBTyxhQUFBO0VBQWEscUNBQUE7RUFBb0MsU0FBQTtFQUFTLG1CQUFBO0FBOEsxMkQ7O0FBOUs2M0Q7RUFBZSxrQkFBQTtFQUFrQixnQkFBQTtFQUFnQix5QkFBQTtFQUF5QixtQkFBQTtBQXFMdjhEOztBQXJMMDlEO0VBQVksZUFBQTtFQUFlLGNBQUE7QUEwTHIvRDs7QUExTG1nRTtFQUFjLGNBQUE7RUFBYyxlQUFBO0VBQWUsb0JBQUE7RUFBb0Isa0JBQUE7QUFpTWxrRTs7QUFqTW9sRTtFQUFhLGVBQUE7RUFBZSxjQUFBO0FBc01obkU7O0FBdE04bkU7RUFBa0IsbUJBQUE7RUFBbUIsWUFBQTtFQUFZLHFCQUFBO0FBNE0vcUU7O0FBNU1vc0U7RUFBc0QsY0FBQTtBQWdOMXZFOztBQWhOd3dFO0VBQWMsbUJBQUE7QUFvTnR4RTs7QUFwTnl5RTtFQUFvQixhQUFBO0VBQWEsbUJBQUE7RUFBbUIsU0FBQTtFQUFTLGVBQUE7RUFBZSxjQUFBO0FBNE5yM0U7O0FBNU5tNEU7RUFBb0Isa0JBQUE7RUFBa0IseUJBQUE7RUFBeUIsa0JBQUE7RUFBa0IsZ0JBQUE7RUFBZ0IsY0FBQTtFQUFjLGdCQUFBO0FBcU9sL0U7O0FBck9rZ0Y7RUFBYSxhQUFBO0VBQWEsd0RBQUE7RUFBc0QsU0FBQTtBQTJPbGxGOztBQTNPMmxGO0VBQU8sWUFBQTtFQUFZLGdCQUFBO0VBQWdCLHlCQUFBO0VBQXlCLG1CQUFBO0VBQW1CLG1CQUFBO0VBQW1CLGdCQUFBO0FBb1A3ckY7O0FBcFA2c0Y7RUFBZSxrQkFBQTtFQUFrQixnQ0FBQTtBQXlQOXVGOztBQXpQOHdGO0VBQWlCLGVBQUE7RUFBZSxlQUFBO0FBOFA5eUY7O0FBOVA2ekY7RUFBaUIsZUFBQTtFQUFlLG1CQUFBO0FBbVE3MUY7O0FBblFnM0Y7RUFBbUIsZUFBQTtFQUFlLGdCQUFBO0FBd1FsNUY7O0FBeFFrNkY7RUFBYyxjQUFBO0VBQWMsaUJBQUE7QUE2UTk3Rjs7QUE3USs4RjtFQUFNLHlCQUFBO0VBQXlCLFdBQUE7RUFBVyxlQUFBO0VBQWUsbUJBQUE7RUFBbUIsZ0JBQUE7QUFxUjNoRzs7QUFyUjJpRztFQUFHLG1CQUFBO0VBQW1CLGNBQUE7RUFBYyxlQUFBO0VBQWUseUJBQUE7RUFBeUIscUJBQUE7RUFBb0IsZ0JBQUE7RUFBZ0IsZ0JBQUE7RUFBZ0IsTUFBQTtBQWdTM3FHOztBQWhTaXJHO0VBQU0sa0JBQUE7RUFBa0IsZ0NBQUE7QUFxU3pzRzs7QUFyU3l1RztFQUEwQyxpQkFBQTtBQXlTbnhHOztBQXpTb3lHO0VBQWUsZ0JBQUE7RUFBZ0IsY0FBQTtBQThTbjBHOztBQTlTaTFHO0VBQWUsbUJBQUE7QUFrVGgyRzs7QUFsVG0zRztFQUFrQixtQkFBQTtFQUFtQixnQkFBQTtBQXVUeDVHOztBQXZUdzZHO0VBQWUscUJBQUE7RUFBcUIsaUJBQUE7RUFBaUIsa0JBQUE7RUFBa0IsbUJBQUE7RUFBbUIsY0FBQTtBQStUbGdIIiwic291cmNlc0NvbnRlbnQiOlsiOmhvc3R7ZGlzcGxheTpibG9jazttaW4taGVpZ2h0OjEwMHZoO2JhY2tncm91bmQ6I2Y1ZjdmYjtjb2xvcjojMWMyZTQ5O2ZvbnQtZmFtaWx5OkFyaWFsLHNhbnMtc2VyaWZ9Kntib3gtc2l6aW5nOmJvcmRlci1ib3h9LmRhc2hib2FyZHttYXgtd2lkdGg6MTQ0MHB4O21hcmdpbjowIGF1dG87cGFkZGluZzozMnB4IGNsYW1wKDE2cHgsM3Z3LDQ0cHgpIDQ4cHh9LnBhZ2UtaGVhZGluZywuc2VjdGlvbi1oZWFkaW5nLC5kYXRlLXRvb2xiYXIsLnBhbmVsLWhlYWRpbmd7ZGlzcGxheTpmbGV4O2p1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuO2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MThweH0ucGFnZS1oZWFkaW5ne21hcmdpbi1ib3R0b206MjhweH0uZXllYnJvd3tmb250LXNpemU6MTBweDtmb250LXdlaWdodDo3MDA7Y29sb3I6IzYyNzk5YjtsZXR0ZXItc3BhY2luZzoxLjhweH1oMXtmb250LXNpemU6MjlweDtsZXR0ZXItc3BhY2luZzotLjhweDttYXJnaW46OHB4IDB9aDJ7Zm9udC1zaXplOjE2cHg7Zm9udC13ZWlnaHQ6NzAwO21hcmdpbjowfXB7Zm9udC1zaXplOjEzcHg7Y29sb3I6IzcxODA5NjttYXJnaW46OHB4IDAgMDtsaW5lLWhlaWdodDoxLjZ9YXt0ZXh0LWRlY29yYXRpb246bm9uZTtjb2xvcjojMjQ1ZDlkfWJ1dHRvbixpbnB1dHtmb250OmluaGVyaXR9YnV0dG9uLGEsaW5wdXR7b3V0bGluZS1vZmZzZXQ6NHB4fWJ1dHRvbntjdXJzb3I6cG9pbnRlcn0uYnV0dG9ue2Rpc3BsYXk6aW5saW5lLWZsZXg7Z2FwOjhweDthbGlnbi1pdGVtczpjZW50ZXI7Ym9yZGVyOjFweCBzb2xpZCAjZGNlNGVmO2JhY2tncm91bmQ6I2ZmZjtwYWRkaW5nOjExcHggMTZweDtib3JkZXItcmFkaXVzOjlweDtmb250LXNpemU6MTJweDtjb2xvcjojMzM0ZDcwfS5idXR0b246ZGlzYWJsZWR7b3BhY2l0eTouNTtjdXJzb3I6d2FpdH0ucXVpY2stYWN0aW9uc3tkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOnJlcGVhdCg0LDFmcik7Z2FwOjE2cHg7bWFyZ2luLWJvdHRvbTozMHB4fS5xdWljay1hY3Rpb25zPmF7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTJweDtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyOjFweCBzb2xpZCAjZTRlYWYyO2JvcmRlci1yYWRpdXM6MTNweDtwYWRkaW5nOjE4cHg7Y29sb3I6IzIwMzg1NDt0cmFuc2l0aW9uOnRyYW5zZm9ybSAuMTVzLGJveC1zaGFkb3cgLjE1c30ucXVpY2stYWN0aW9ucz5hOmhvdmVye3RyYW5zZm9ybTp0cmFuc2xhdGVZKC0ycHgpO2JveC1zaGFkb3c6MCA2cHggMjBweCAjMTUzMTU2MGN9LnF1aWNrLWFjdGlvbnM+YT5zcGFuOm50aC1jaGlsZCgyKXtmb250LXdlaWdodDo3MDA7Zm9udC1zaXplOjEzcHg7ZmxleDoxfS5xdWljay1hY3Rpb25zIHNtYWxse2Rpc3BsYXk6YmxvY2s7Zm9udC1zaXplOjExcHg7Y29sb3I6IzgwOTBhNTtmb250LXdlaWdodDo0MDA7bWFyZ2luLXRvcDo1cHh9LnF1aWNrLWFjdGlvbnM+YT4ucGl7Zm9udC1zaXplOjExcHg7Y29sb3I6IzhhOWFiMH0uYWN0aW9uLWljb257ZGlzcGxheTpncmlkO3BsYWNlLWl0ZW1zOmNlbnRlcjt3aWR0aDo0MnB4O2hlaWdodDo0MnB4O2JvcmRlci1yYWRpdXM6MTFweH0uYmx1ZXtiYWNrZ3JvdW5kOiNlYWYxZmY7Y29sb3I6IzI1NjNlYn0uYW1iZXJ7YmFja2dyb3VuZDojZmZmNGUyO2NvbG9yOiNiZTdhMTJ9LnZpb2xldHtiYWNrZ3JvdW5kOiNmMWViZmY7Y29sb3I6IzgwNWFkNX0uZ3JlZW57YmFja2dyb3VuZDojZTdmN2VmO2NvbG9yOiMxNTk4NzV9LnNlY3Rpb24taGVhZGluZ3ttYXJnaW4tYm90dG9tOjE0cHh9LnNlY3Rpb24taGVhZGluZz5zcGFue2ZvbnQtc2l6ZToxMXB4O2NvbG9yOiM4MDkwYTV9LnN0YXRze2Rpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6cmVwZWF0KDQsMWZyKTtnYXA6MTZweDttYXJnaW4tYm90dG9tOjMwcHh9LnN0YXRzIGFydGljbGV7cGFkZGluZzoyMXB4IDIzcHg7YmFja2dyb3VuZDojZmZmO2JvcmRlcjoxcHggc29saWQgI2U0ZWFmMjtib3JkZXItcmFkaXVzOjEzcHh9LnN0YXQtbGFiZWx7Zm9udC1zaXplOjEycHg7Y29sb3I6IzYwNzM4Y30uc3RhdHMgc3Ryb25ne2Rpc3BsYXk6YmxvY2s7Zm9udC1zaXplOjMxcHg7bGV0dGVyLXNwYWNpbmc6LTFweDttYXJnaW46MTJweCAwIDlweH0uc3RhdHMgc21hbGx7Zm9udC1zaXplOjExcHg7Y29sb3I6IzhhOThhYX0uc3RhdHMgLmRlbGl2ZXJlZHtiYWNrZ3JvdW5kOiMxNzQ3N2U7Y29sb3I6d2hpdGU7Ym9yZGVyLWNvbG9yOiMxNzQ3N2V9LnN0YXRzIC5kZWxpdmVyZWQgLnN0YXQtbGFiZWwsLnN0YXRzIC5kZWxpdmVyZWQgc21hbGx7Y29sb3I6I2M0ZDdlZH0uZGF0ZS10b29sYmFye3BhZGRpbmc6MnB4IDAgMjBweH0uZGF0ZS10b29sYmFyIGxhYmVse2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7Z2FwOjEycHg7Zm9udC1zaXplOjEycHg7Y29sb3I6IzYwNzM4Y30uZGF0ZS10b29sYmFyIGlucHV0e3BhZGRpbmc6MTBweCAxMnB4O2JvcmRlcjoxcHggc29saWQgI2RjZTRlZjtib3JkZXItcmFkaXVzOjhweDtiYWNrZ3JvdW5kOiNmZmY7Y29sb3I6IzMzNGQ3MDttaW4td2lkdGg6MTUwcHh9LnJlcG9ydC1ncmlke2Rpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6bWlubWF4KDAsMmZyKSBtaW5tYXgoMjYwcHgsMWZyKTtnYXA6MjBweH0ucGFuZWx7bWluLXdpZHRoOjA7YmFja2dyb3VuZDojZmZmO2JvcmRlcjoxcHggc29saWQgI2U0ZWFmMjtib3JkZXItcmFkaXVzOjEzcHg7bWFyZ2luLWJvdHRvbToyMHB4O292ZXJmbG93OmhpZGRlbn0ucGFuZWwtaGVhZGluZ3twYWRkaW5nOjIycHggMjRweDtib3JkZXItYm90dG9tOjFweCBzb2xpZCAjZWVmMWY2fS5wYW5lbC1oZWFkaW5nIHB7Zm9udC1zaXplOjExcHg7bWFyZ2luLXRvcDo2cHh9LnBhbmVsLWhlYWRpbmcgYXtmb250LXNpemU6MTFweDt3aGl0ZS1zcGFjZTpub3dyYXB9LnBhbmVsLWhlYWRpbmcgYSBpe2ZvbnQtc2l6ZToxMHB4O21hcmdpbi1sZWZ0OjVweH0udGFibGUtc2Nyb2xse292ZXJmbG93OmF1dG87bWF4LWhlaWdodDo0MjBweH10YWJsZXtib3JkZXItY29sbGFwc2U6Y29sbGFwc2U7d2lkdGg6MTAwJTtmb250LXNpemU6MTJweDt3aGl0ZS1zcGFjZTpub3dyYXA7dGV4dC1hbGlnbjpsZWZ0fXRoe2JhY2tncm91bmQ6I2Y4ZmFmZDtjb2xvcjojNzY4NTliO2ZvbnQtc2l6ZToxMHB4O3RleHQtdHJhbnNmb3JtOnVwcGVyY2FzZTtsZXR0ZXItc3BhY2luZzouNHB4O2ZvbnQtd2VpZ2h0OjYwMDtwb3NpdGlvbjpzdGlja3k7dG9wOjB9dGQsdGh7cGFkZGluZzoxNXB4IDI0cHg7Ym9yZGVyLWJvdHRvbToxcHggc29saWQgI2VkZjFmNn10ZDpub3QoOmZpcnN0LWNoaWxkKSx0aDpub3QoOmZpcnN0LWNoaWxkKXt0ZXh0LWFsaWduOnJpZ2h0fXRkOmZpcnN0LWNoaWxke2ZvbnQtd2VpZ2h0OjYwMDtjb2xvcjojMzM0ZDcwfXRib2R5IHRyOmhvdmVye2JhY2tncm91bmQ6I2Y5ZmJmZX10Zm9vdCB0ZCx0Zm9vdCB0aHtiYWNrZ3JvdW5kOiNmOGZhZmQ7Zm9udC13ZWlnaHQ6NzAwfS5iYWRnZS1zdWNjZXNze2Rpc3BsYXk6aW5saW5lLWJsb2NrO3BhZGRpbmc6NHB4IDEwcHg7Ym9yZGVyLXJhZGl1czo1cHg7YmFja2dyb3VuZDojZTlmN2YwO2NvbG9yOiMyMDgzNWZ9Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=src_app_USER_dashboard_dashboard_component_ts.js.map