"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_empolyee_unloading_unloading_component_ts"],{

/***/ 44671:
/*!***********************************************************!*\
  !*** ./src/app/empolyee/unloading/unloading.component.ts ***!
  \***********************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   UnloadingComponent: () => (/* binding */ UnloadingComponent)
/* harmony export */ });
/* harmony import */ var D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../shared/route-cities.module */ 36805);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _zxing_ngx_scanner__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @zxing/ngx-scanner */ 42739);
/* harmony import */ var file_saver__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! file-saver */ 85841);
/* harmony import */ var file_saver__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(file_saver__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var primeng_ripple__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! primeng/ripple */ 30078);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../USER/header/header.component */ 36986);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var src_app_service_token_service__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! src/app/service/token.service */ 37074);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ngx-toastr */ 54285);



















const _c0 = ["selectElem"];
const _c1 = ["branch"];
const _c2 = ["selectvehicle"];
const _c3 = ["demoSelect"];
function UnloadingComponent_option_20_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", city_r13.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](city_r13.cityName);
  }
}
function UnloadingComponent_option_29_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r14 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", city_r14.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", city_r14.cityName, " ");
  }
}
function UnloadingComponent_option_45_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r15 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", branch_r15.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate1"](" ", branch_r15.name, " ");
  }
}
function UnloadingComponent_option_53_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "option", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const vehicle_r16 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("value", vehicle_r16.vehicleNo);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](vehicle_r16.vehicleNo);
  }
}
function UnloadingComponent_i_59_Template(rf, ctx) {
  if (rf & 1) {
    const _r18 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "i", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function UnloadingComponent_i_59_Template_i_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r18);
      const ctx_r17 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r17.printTable());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
}
function UnloadingComponent_i_60_Template(rf, ctx) {
  if (rf & 1) {
    const _r20 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "i", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function UnloadingComponent_i_60_Template_i_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r20);
      const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r19.ExportEXcel());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
}
function UnloadingComponent_div_61_Template(rf, ctx) {
  if (rf & 1) {
    const _r22 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 39)(1, "div", 40)(2, "zxing-scanner", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("scanSuccess", function UnloadingComponent_div_61_Template_zxing_scanner_scanSuccess_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r22);
      const ctx_r21 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r21.handleQrCodeResult($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "button", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function UnloadingComponent_div_61_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r22);
      const ctx_r23 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r23.closeScanner());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](4, "Close");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("torch", false)("tryHarder", true);
  }
}
function UnloadingComponent_div_63_span_4_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate2"]("Paid: ", ctx_r24.summary.paid.totalQuantity, " | \u00C3\u0192\u00C2\u00A2\u00C3\u00A2\u00E2\u201A\u00AC\u00C5\u00A1\u00C3\u201A\u00C2\u00B9", ctx_r24.summary.paid.totalGrandTotal, "");
  }
}
function UnloadingComponent_div_63_span_5_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r25 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate2"]("ToPay: ", ctx_r25.summary.toPay.totalQuantity, " | \u00C3\u0192\u00C2\u00A2\u00C3\u00A2\u00E2\u201A\u00AC\u00C5\u00A1\u00C3\u201A\u00C2\u00B9", ctx_r25.summary.toPay.totalGrandTotal, "");
  }
}
function UnloadingComponent_div_63_span_6_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "span", 46);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate2"]("Credit: ", ctx_r26.summary.credit.totalQuantity, " | \u00C3\u0192\u00C2\u00A2\u00C3\u00A2\u00E2\u201A\u00AC\u00C5\u00A1\u00C3\u201A\u00C2\u00B9", ctx_r26.summary.credit.totalGrandTotal, "");
  }
}
function UnloadingComponent_div_63_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 43)(1, "div")(2, "strong");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](3, "Summary:");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](4, UnloadingComponent_div_63_span_4_Template, 2, 2, "span", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](5, UnloadingComponent_div_63_span_5_Template, 2, 2, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](6, UnloadingComponent_div_63_span_6_Template, 2, 2, "span", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r11.summary.paid);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r11.summary.toPay);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx_r11.summary.credit);
  }
}
function UnloadingComponent_div_64_tr_30_Template(rf, ctx) {
  if (rf & 1) {
    const _r31 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "tr")(1, "td")(2, "input", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("change", function UnloadingComponent_div_64_tr_30_Template_input_change_2_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r31);
      const row_r28 = restoredCtx.$implicit;
      const ctx_r30 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r30.onGrnNoChange($event, row_r28.grnNo));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](13, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](15, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](17, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](19);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](20, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](22, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](24, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const row_r28 = ctx.$implicit;
    const i_r29 = ctx.index;
    const ctx_r27 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"](2);
    let tmp_0_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("checked", (tmp_0_0 = ctx_r27.form1.get("grnNo")) == null ? null : tmp_0_0.value.includes(row_r28.grnNo));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](i_r29 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28 == null ? null : row_r28.lrNumber);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28 == null ? null : row_r28.pickUpBranchname);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28 == null ? null : row_r28.dropBranchname);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28 == null ? null : row_r28.fromCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28 == null ? null : row_r28.toCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind2"](17, 12, row_r28 == null ? null : row_r28.bookingDate, "short"));
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28 == null ? null : row_r28.senderName);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28 == null ? null : row_r28.receiverName);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28.totalQuantity);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](row_r28.grandTotal);
  }
}
function UnloadingComponent_div_64_Template(rf, ctx) {
  if (rf & 1) {
    const _r33 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](0, "div", 47)(1, "table", 48)(2, "thead")(3, "tr")(4, "th")(5, "input", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("change", function UnloadingComponent_div_64_Template_input_change_5_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵrestoreView"](_r33);
      const ctx_r32 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵresetView"](ctx_r32.onSelectAllChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](6, " Select All ");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](7, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](8, "S.No");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](9, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](10, "GRN No");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](11, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](12, "Book by Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](13, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](14, "Drop Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](15, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](16, "From City");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](17, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](18, "To City");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](19, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](20, "Booking Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](21, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](22, "Sender");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](23, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](24, "Receiver");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](25, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](26, "Qty");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](27, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](28, "Charges");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](29, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](30, UnloadingComponent_div_64_tr_30_Template, 26, 15, "tr", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r12 = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("checked", ctx_r12.allSelected);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx_r12.bkdata);
  }
}
class UnloadingComponent {
  constructor(api, token, zone, fb, activeroute, toastr, cdRef) {
    this.api = api;
    this.token = token;
    this.zone = zone;
    this.fb = fb;
    this.activeroute = activeroute;
    this.toastr = toastr;
    this.cdRef = cdRef;
    this.vehicle = {};
    this.searchTerm = ''; // For binding with input field
    this.idselectmsg = '';
    this.errorMessage = '';
    this.LoadSuccess = false;
    this.allSelected = false;
    this.bkdata = [];
    this.summary = {};
    this.qrdata = '';
    this.showScanner = false;
    this.today = new Date();
    this.originCitiesReady = false;
    this.originBranchesReady = false;
    this.originProfileReady = false;
    this.originApplied = false;
    this.isSavingUnloading = false;
    this.form = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_7__.Validators.required],
      fromCity: [''],
      toCity: [''],
      vehicalNumber: [''],
      branch: [''] // ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â¦
    });

    this.form1 = this.fb.group({
      fromBookingDate: [''],
      toBookingDate: [''],
      fromCity: this.fb.array([]),
      toCity: [''],
      branch: [''],
      vehicalNumber: [''],
      grnNo: this.fb.array([]),
      bookingType: ['']
    });
  }
  ngOnInit() {
    this.form.get('toCity')?.valueChanges.subscribe(city => this.onFromcitySelect({
      target: {
        value: city
      }
    }));
    this.form.get('branch')?.valueChanges.subscribe(() => this.clearOriginParcels());
    this.api.getData('branch').subscribe(rows => {
      this.branchdata = rows;
      this.originBranchesReady = true;
      this.applyLoadingOrigin();
    });
    this.api.GetProfileData().subscribe(profile => {
      this.loadingProfile = profile;
      this.originProfileReady = true;
      this.applyLoadingOrigin();
    });
    this.searchTerm = this.activeroute.snapshot.params['grnNumber'];
    this.getCities();
    this.getvehicleData();
    // this.updateFormattedDate();
  }

  getTodayDateString() {
    const today = new Date();
    const day = ('0' + today.getDate()).slice(-2);
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const year = today.getFullYear();
    return `${year}-${month}-${day}`; // ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â HTML date input format
  }

  ngAfterViewInit() {
    this.initOriginSelectors();
    new SlimSelect({
      select: this.demoSelect.nativeElement
    });
    setTimeout(() => {
      // $(this.demoSelect.nativeElement).select2();
      $(this.demoSelect.nativeElement).on('select2:select', event => {
        const selectedCity = event.params.data.id;
        this.form.get('fromCity')?.setValue(selectedCity);
      });
      $(this.selectElem.nativeElement).select2();
      $(this.selectElem.nativeElement).on('select2:select', event => {
        const selectedCity = event.params.data.id;
        this.zone.run(() => this.form.get('toCity')?.setValue(selectedCity));
        this.onTocitySelect({
          target: {
            value: selectedCity
          }
        });
      });
      $(this.branch.nativeElement).select2();
      $(this.branch.nativeElement).on('select2:select', event => {
        const selectedBranch = event.params.data.id;
        this.zone.run(() => this.form.get('branch')?.setValue(selectedBranch));
      });
      $(this.selectvehicle.nativeElement).select2();
      $(this.selectvehicle.nativeElement).on('select2:select', event => {
        const selectedVehicle = event.params.data.id;
        this.form.get('vehicalNumber')?.setValue(selectedVehicle);
      });
    }, 0);
  }
  onLoad() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    const value = this.form.getRawValue();
    this.clearOriginParcels();
    this.api.FilterParcelUnLoading({
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity || [],
      toCity: value.toCity || '',
      branch: value.branch || '',
      vehicalNumber: value.vehicalNumber || ''
    }).subscribe({
      next: response => {
        const rows = Array.isArray(response) ? response : Array.isArray(response?.data) ? response.data : [];
        this.bkdata = rows.flatMap(row => Array.isArray(row?.bookings) ? row.bookings : [row]);
        this.apiResponse = rows;
        this.LoadSuccess = this.bkdata.length > 0;
        this.summary = {};
        for (const row of this.bkdata) {
          const type = row.bookingType;
          this.summary[type] ||= {
            totalQuantity: 0,
            totalGrandTotal: 0
          };
          this.summary[type].totalQuantity += Number(row.totalQuantity) || 0;
          this.summary[type].totalGrandTotal += Number(row.grandTotal) || 0;
        }
        this.form1.patchValue({
          branch: value.branch,
          vehicalNumber: value.vehicalNumber
        });
        if (!this.bkdata.length) this.toastr.info('No loaded parcels found for these filters.', 'No parcels');
      },
      error: error => this.toastr.error(error?.error?.message || 'Unable to fetch loaded parcels.', 'Unloading filter')
    });
  }
  openScanner() {
    this.showScanner = true;
  }
  closeScanner() {
    this.showScanner = false;
  }
  handleQrCodeResult(result) {
    this.closeScanner();
    // Don't set this.data = result directly here (it's just a string)
    this.getQRdata(result);
  }
  getQRdata(id) {
    this.api.GetQrUnloadGRNnumber(id).subscribe(res => {
      let newData = [];
      // Normalize based on your API structure
      if (res?.data?.length) {
        this.apiResponse = res.data || [];
        // Combine all bookings into one array
        this.bkdata = this.apiResponse.flatMap(item => item.bookings);
      } else if (Array.isArray(res)) {
        newData = res;
      } else if (typeof res === 'object') {
        newData = [res];
      }
      this.bkdata = [...this.bkdata, ...newData]; // avoid push()
      this.toastr.success('Parcel Unloaded successfully', 'Success');
      this.cdRef.detectChanges(); // Ensure UI refresh if needed
    }, () => {
      this.toastr.error('Parcel already Unloaded or Error occurred', 'Error');
    });
  }
  onTocitySelect(event) {
    this.onFromcitySelect(event);
  }
  get assignedLoadingBranch() {
    const ref = this.loadingProfile?.branchId;
    return (this.branchdata || []).find(branch => String(branch._id) === String(ref?._id || ref) || branch.branchUniqueId === (ref?.branchUniqueId || ref));
  }
  get originCityChoices() {
    if (this.token.isAdmin()) return this.cities || [];
    const city = String(this.assignedLoadingBranch?.city || '').trim().toLowerCase();
    return (this.cities || []).filter(row => String(row.cityName).trim().toLowerCase() === city);
  }
  syncLoadingSelectors() {
    setTimeout(() => {
      for (const [ref, key] of [[this.selectElem, 'toCity'], [this.branch, 'branch']]) if (ref?.nativeElement) $(ref.nativeElement).val(this.form.get(key)?.value || '').trigger('change.select2');
    }, 0);
  }
  initOriginSelectors() {
    for (const [ref, key] of [[this.selectElem, 'toCity'], [this.branch, 'branch']]) {
      if (!ref?.nativeElement) continue;
      const element = $(ref.nativeElement);
      if (!element.hasClass('select2-hidden-accessible')) element.select2();
      element.off('select2:select.loadingOrigin').on('select2:select.loadingOrigin', event => this.zone.run(() => this.form.get(key)?.setValue(event.params.data.id)));
    }
    this.syncLoadingSelectors();
  }
  applyLoadingOrigin() {
    if (this.originApplied || !this.originCitiesReady || !this.originBranchesReady || !this.originProfileReady) return;
    this.originApplied = true;
    if (this.form.get('toCity')?.value) return;
    const assigned = this.assignedLoadingBranch;
    const candidates = this.token.isAdmin() ? [...(this.branchdata || [])].sort((a, b) => Number(b.branchType === 'main') - Number(a.branchType === 'main') || String(a._id).localeCompare(String(b._id))) : [];
    const branch = assigned || candidates[0];
    const city = this.originCityChoices.find(row => String(row.cityName).trim().toLowerCase() === String(branch?.city || '').trim().toLowerCase());
    if (!city) return;
    this.form.patchValue({
      toCity: city.cityName
    });
    if (branch && (this.tbcdata || []).some(row => row.branchUniqueId === branch.branchUniqueId)) this.form.patchValue({
      branch: branch.branchUniqueId
    });
    this.syncLoadingSelectors();
  }
  clearOriginParcels() {
    this.data = null;
    this.LoadSuccess = false;
    this.bkdata = [];
    this.apiResponse = [];
    this.summary = {};
    this.allSelected = false;
    this.form1.get('grnNo')?.clear();
  }
  onFromcitySelect(event) {
    let city = String(event?.target?.value || '');
    const assigned = this.assignedLoadingBranch;
    if (!this.token.isAdmin() && assigned && city.trim().toLowerCase() !== String(assigned.city).trim().toLowerCase()) city = this.originCityChoices[0]?.cityName || '';
    if (this.form.get('toCity')?.value !== city) {
      this.form.patchValue({
        toCity: city
      });
      return;
    }
    this.clearOriginParcels();
    this.tbcdata = (this.branchdata || []).filter(branch => String(branch.city).trim().toLowerCase() === city.trim().toLowerCase() && (this.token.isAdmin() || String(branch._id) === String(assigned?._id)));
    if (!(this.tbcdata || []).some(branch => branch.branchUniqueId === this.form.get('branch')?.value)) this.form.patchValue({
      branch: ''
    });
    this.syncLoadingSelectors();
  }
  getCities() {
    this.api.GetCities().subscribe({
      next: response => {
        this.cities = response;
        this.originCitiesReady = true;
        this.applyLoadingOrigin();
      },
      error: error => {
        console.error('Error fetching cities:', error);
        alert('Failed to fetch cities data.');
      }
    });
  }
  get fromCityArray() {
    return this.form.get('fromCity');
  }
  onFromCityChange(event) {
    const values = Array.from(event.target.selectedOptions || []).map(option => option.value);
    this.zone.run(() => this.form.get('fromCity')?.setValue(values));
  }
  setFormArray(controlName, values) {
    const formArray = this.form1.get(controlName);
    formArray.clear(); // Clear existing
    values.flat().forEach(value => {
      formArray.push(this.fb.control(value));
    });
  }
  onGrnNoChange(event, grnNo) {
    const formArray = this.form1.get('grnNo');
    if (event.target.checked) {
      // Add if not already selected
      if (!formArray.value.includes(grnNo)) {
        formArray.push(this.fb.control(grnNo));
      }
    } else {
      // Remove if unchecked
      const index = formArray.value.indexOf(grnNo);
      if (index > -1) {
        formArray.removeAt(index);
      }
    }
    // ÃƒÆ’Ã†â€™Ãƒâ€šÃ‚Â¢ÃƒÆ’Ã¢â‚¬Â¦ÃƒÂ¢Ã¢â€šÂ¬Ã…â€œÃƒÆ’Ã‚Â¢ÃƒÂ¢Ã¢â‚¬Å¡Ã‚Â¬Ãƒâ€šÃ‚Â¦ Update "Select All" status based on selected values
    this.allSelected = this.bkdata.length === formArray.value.length;
  }
  onSelectAllChange(event) {
    const formArray = this.form1.get('grnNo');
    formArray.clear();
    if (event.target.checked && this.bkdata?.length > 0) {
      this.bkdata.forEach(row => {
        const grn = row?.grnNo;
        if (grn && !formArray.value.includes(grn)) {
          formArray.push(this.fb.control(grn));
        }
      });
    }
    this.allSelected = event.target.checked;
  }
  getvehicleData() {
    this.api.VehicleData().subscribe({
      next: response => {
        this.vehicle = response;
      },
      error: error => {
        console.error('Error fetching vehicle data:', error);
      }
    });
  }
  ParcelLoad() {
    if (this.isSavingUnloading) return;
    const ids = new Set((this.form1.get('grnNo')?.value || []).map(id => String(id)));
    const rows = this.bkdata.filter(row => ids.has(String(row.grnNo)));
    if (!rows.length) {
      this.toastr.warning('Select at least one parcel to unload.', 'Select parcels');
      return;
    }
    const branch = this.form.get('branch')?.value || rows[0].dropBranch;
    const vehicle = this.form.get('vehicalNumber')?.value || rows[0].vehicalNumber;
    if (rows.some(row => row.dropBranch !== branch || row.vehicalNumber !== vehicle || row.bookingType !== rows[0].bookingType)) {
      this.toastr.warning('Select parcels with the same drop branch, vehicle and booking type.', 'Check selected parcels');
      return;
    }
    if (!vehicle) {
      this.toastr.warning('Select the vehicle used for these parcels.', 'Vehicle required');
      return;
    }
    const payload = {
      fromBookingDate: this.form.get('fromDate')?.value,
      toBookingDate: this.form.get('toDate')?.value,
      fromCity: [...new Set(rows.map(row => row.fromCity))],
      toCity: rows[0].toCity,
      branch,
      vehicalNumber: vehicle,
      grnNo: rows.map(row => row.grnNo),
      lrNumber: rows.map(row => row.lrNumber),
      bookingType: rows[0].bookingType
    };
    this.isSavingUnloading = true;
    this.api.ParcelUnLoading(payload).subscribe({
      next: () => {
        this.isSavingUnloading = false;
        this.clearOriginParcels();
        this.toastr.success('Selected parcels unloaded successfully.', 'Success');
      },
      error: error => {
        this.isSavingUnloading = false;
        this.toastr.error(error?.error?.message || 'Unable to save parcel unloading.', 'Unloading failed');
      }
    });
  }
  // selectedDate: string = moment().format('YYYY/MM/DD');
  // formattedDate: string = '';
  //   dateFormat: string = 'DD/MMMM/YYYY';
  //   updateFormattedDate() {
  //     if (this.selectedDate) {
  //       this.formattedDate = moment(this.selectedDate, 'YYYY-MM-DD').format(this.dateFormat);
  //     }
  //   }
  //   onSubmit() {
  //     alert('Selected Date: ' + this.selectedDate + '\nFormatted: ' + this.formattedDate);
  //   }
  printTable() {
    const printContent = document.getElementById('print-section');
    const WindowPrt = window.open('', '', 'width=900,height=650');
    if (WindowPrt && printContent) {
      WindowPrt.document.write(`
          <html>
            <head>
              <title>Print Table</title>
              <style>
                table {
                  width: 100%;
                  border-collapse: collapse;
                }
                th, td {
                  border: 1px solid black;
                  padding: 8px;
                  text-align: left;
                }
              </style>
            </head>
            <body onload="window.print(); window.close();">
              ${printContent.innerHTML}
            </body>
          </html>
        `);
      WindowPrt.document.close();
    }
  }
  ExportEXcel() {
    var _this = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const XLSX = yield __webpack_require__.e(/*! import() */ "node_modules_xlsx_xlsx_mjs").then(__webpack_require__.bind(__webpack_require__, /*! xlsx */ 13857));
      const headerData = [];
      // Optional: Add title or meta info
      headerData.push(['Parcel Booking GRN Report']);
      headerData.push([`Print Date: ${_this.formatDate(_this.today)} Time: ${_this.formatTime(_this.today)}`]);
      headerData.push([]); // Blank row
      // Table headers
      const tableHeaders = ['S.No', 'GRN No', 'Book by Branch', 'Drop Branch', 'From City', 'To City', 'Booking Date', 'Sender', 'Receiver', 'Qty', 'Charges'];
      headerData.push(tableHeaders);
      // Table data rows
      const tableRows = _this.bkdata.map((row, index) => [index + 1, row?.lrNumber, row?.pickUpBranchname, row?.dropBranchname, row?.fromCity, row?.toCity, _this.formatDate(row?.bookingDate), row?.senderName, row?.receiverName, row?.totalQuantity, row?.grandTotal]);
      const sheetData = [...headerData, ...tableRows];
      const worksheet = XLSX.utils.aoa_to_sheet(sheetData);
      const workbook = {
        Sheets: {
          'Report': worksheet
        },
        SheetNames: ['Report']
      };
      const excelBuffer = XLSX.write(workbook, {
        bookType: 'xlsx',
        type: 'array'
      });
      const blob = new Blob([excelBuffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet;charset=UTF-8'
      });
      file_saver__WEBPACK_IMPORTED_MODULE_2__.saveAs(blob, 'Parcel_GRN_Report.xlsx');
    })();
  }
  formatDate(date) {
    const d = new Date(date);
    return `${d.getDate().toString().padStart(2, '0')}-${(d.getMonth() + 1).toString().padStart(2, '0')}-${d.getFullYear()}`;
  }
  formatTime(date) {
    const d = new Date(date);
    return d.toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit',
      hour12: true
    });
  }
  static {
    this.ɵfac = function UnloadingComponent_Factory(t) {
      return new (t || UnloadingComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_4__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](src_app_service_token_service__WEBPACK_IMPORTED_MODULE_5__.TokenService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_6__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_8__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_9__.ToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_6__.ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵdefineComponent"]({
      type: UnloadingComponent,
      selectors: [["app-unloading"]],
      viewQuery: function UnloadingComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵviewQuery"](_c1, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵviewQuery"](_c2, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵviewQuery"](_c3, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵloadQuery"]()) && (ctx.selectElem = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵloadQuery"]()) && (ctx.branch = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵloadQuery"]()) && (ctx.selectvehicle = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵloadQuery"]()) && (ctx.demoSelect = _t.first);
        }
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵStandaloneFeature"]],
      decls: 72,
      vars: 25,
      consts: [[1, "text-center", "mb-4", "pt-5", 2, "color", "#3C3C3C", "font-size", "20px", "font-family", "Poppins", "font-weight", "500", "text-decoration", "underline", "margin-top", "4%", "word-wrap", "break-word"], [1, "container", "pt-5", "pb-5", 2, "border", "1px solid #7C7C7C"], [1, "container"], [3, "formGroup"], [1, "row", "g-3"], [1, "col-md-4", "col-sm-12"], [1, "form-label"], [1, "unloading-date"], ["type", "date", "lang", "en-GB", "aria-label", "From date (DD-MM-YYYY)", "formControlName", "fromDate", 1, "form-control", "form-control-sm"], ["aria-hidden", "true"], ["multiple", "", 1, "form-control", 3, "routeOrigin", "routeCitySelection", "change"], ["demoSelect", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "toCity", 1, "form-select", "form-select-sm"], ["selectElem", ""], ["value", ""], ["type", "date", "lang", "en-GB", "aria-label", "To date (DD-MM-YYYY)", "formControlName", "toDate", 1, "form-control", "form-control-sm"], ["formControlName", "branch", 1, "form-select", "form-select-sm"], ["branch", ""], ["formControlName", "vehicalNumber", "aria-label", "Large select example", 1, "form-select", "form-select-sm", "mb-3"], ["selectvehicle", ""], ["value", "", "selected", ""], [1, "col-md-12", "col-sm-12", "mt-5"], [1, "d-flex", "justify-content-center", "align-items-center", "gap-4", "flex-wrap"], ["pRipple", "", 1, "btn", "btn-primary", "btn-sm", 2, "width", "10rem", 3, "click"], ["src", "assets/scanner.png", "alt", "Scan QR", 2, "width", "30px", "height", "30px", "cursor", "pointer", 3, "click"], ["class", "fa fa-print", "style", "font-size: 35px; cursor: pointer; color: green;", "aria-hidden", "true", 3, "click", 4, "ngIf"], ["class", "fa fa-file-excel-o", "style", "font-size: 30px; cursor: pointer; color: green;", "aria-hidden", "true", 3, "click", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; background: rgba(0,0,0,0.5); width: 100%; height: 100%;", 4, "ngIf"], [1, "mt-3", "text-uppercase", "text-primary"], ["class", "mt-4 d-flex justify-content-between", 4, "ngIf"], ["class", "table-responsive mt-3", "id", "print-section", 4, "ngIf"], [1, "container", "pb-3"], [1, "row"], [1, "col-md-3", "d-flex", "align-items-end"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 2, "width", "10rem", 3, "disabled", "click"], [3, "value"], ["aria-hidden", "true", 1, "fa", "fa-print", 2, "font-size", "35px", "cursor", "pointer", "color", "green", 3, "click"], ["aria-hidden", "true", 1, "fa", "fa-file-excel-o", 2, "font-size", "30px", "cursor", "pointer", "color", "green", 3, "click"], [2, "position", "fixed", "top", "0", "left", "0", "background", "rgba(0,0,0,0.5)", "width", "100%", "height", "100%"], [2, "margin", "10% auto", "background", "white", "padding", "20px", "width", "80%", "max-width", "400px"], [3, "torch", "tryHarder", "scanSuccess"], [3, "click"], [1, "mt-4", "d-flex", "justify-content-between"], [4, "ngIf"], ["class", "ms-3", 4, "ngIf"], [1, "ms-3"], ["id", "print-section", 1, "table-responsive", "mt-3"], [1, "table", "table-bordered", "table-striped"], ["type", "checkbox", 3, "checked", "change"], [4, "ngFor", "ngForOf"]],
      template: function UnloadingComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](1, "h4", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](2, "Parcel UnLoading Offline");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](3, "div", 1)(4, "div", 2)(5, "form", 3)(6, "div", 4)(7, "div", 5)(8, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](9, "From Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](10, "div", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](11, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](12, "span", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](14, "date");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](15, "div", 5)(16, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](17, "From City");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](18, "select", 10, 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("change", function UnloadingComponent_Template_select_change_18_listener($event) {
            return ctx.onFromCityChange($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](20, UnloadingComponent_option_20_Template, 2, 2, "option", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](21, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](22, "div", 5)(23, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](24, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](25, "select", 13, 14)(27, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](28, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](29, UnloadingComponent_option_29_Template, 2, 2, "option", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](30, "div", 5)(31, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](32, "To Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](33, "div", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](34, "input", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](35, "span", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](36);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipe"](37, "date");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](38, "div", 5)(39, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](40, "Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](41, "select", 17, 18)(43, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](44, "Select Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](45, UnloadingComponent_option_45_Template, 2, 2, "option", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](46, "div", 5)(47, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](48, "Vehicle Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](49, "select", 19, 20)(51, "option", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](52, "Select Vehicle Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](53, UnloadingComponent_option_53_Template, 2, 2, "option", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](54, "div", 22)(55, "div", 23)(56, "button", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function UnloadingComponent_Template_button_click_56_listener() {
            return ctx.onLoad();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](57, " Load ");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](58, "img", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function UnloadingComponent_Template_img_click_58_listener() {
            return ctx.openScanner();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](59, UnloadingComponent_i_59_Template, 1, 0, "i", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](60, UnloadingComponent_i_60_Template, 1, 0, "i", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](61, UnloadingComponent_div_61_Template, 5, 2, "div", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](62, "h5", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](63, UnloadingComponent_div_63_Template, 7, 3, "div", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtemplate"](64, UnloadingComponent_div_64_Template, 31, 2, "div", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](65, "form", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelement"](66, "div", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementStart"](67, "div", 2)(68, "div", 33)(69, "div", 34)(70, "button", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵlistener"]("click", function UnloadingComponent_Template_button_click_70_listener() {
            return ctx.ParcelLoad();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtext"](71, "Save");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵelementEnd"]()()()()()();
        }
        if (rf & 2) {
          let tmp_1_0;
          let tmp_6_0;
          let tmp_15_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](((tmp_1_0 = ctx.form.get("fromDate")) == null ? null : tmp_1_0.value) ? _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind2"](14, 16, (tmp_1_0 = ctx.form.get("fromDate")) == null ? null : tmp_1_0.value, "dd-MM-yyyy") : "DD-MM-YYYY");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("routeOrigin", ctx.form.get("toCity"))("routeCitySelection", ctx.form.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind2"](21, 19, ctx.cities, ctx.form.value.toCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx.originCityChoices);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵtextInterpolate"](((tmp_6_0 = ctx.form.get("toDate")) == null ? null : tmp_6_0.value) ? _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵpipeBind2"](37, 22, (tmp_6_0 = ctx.form.get("toDate")) == null ? null : tmp_6_0.value, "dd-MM-yyyy") : "DD-MM-YYYY");
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngForOf", ctx.vehicle);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.bkdata.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.bkdata.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.showScanner);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.summary);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("ngIf", ctx.bkdata.length > 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("formGroup", ctx.form1);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_6__["ɵɵproperty"]("disabled", ctx.isSavingUnloading || !((tmp_15_0 = ctx.form1.get("grnNo")) == null ? null : tmp_15_0.value == null ? null : tmp_15_0.value.length));
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.OtherRouteCitiesPipe, _angular_common__WEBPACK_IMPORTED_MODULE_10__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_10__.DatePipe, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_7__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_7__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_7__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_8__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_3__.HeaderComponent, primeng_ripple__WEBPACK_IMPORTED_MODULE_11__.RippleModule, primeng_ripple__WEBPACK_IMPORTED_MODULE_11__.Ripple, _zxing_ngx_scanner__WEBPACK_IMPORTED_MODULE_12__.ZXingScannerModule, _zxing_ngx_scanner__WEBPACK_IMPORTED_MODULE_12__.ZXingScannerComponent],
      styles: [".custom-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  border-bottom: 1px solid #ccc;\n}\n\n  .ss-main .ss-multi-selected .ss-values .ss-value {\n  background-color: #034F92 !important;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  color: #3C3C3C;\n  font-size: 15.17px;\n  font-family: Poppins;\n  font-weight: 500;\n  word-wrap: break-word;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n\n\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important; \n\n  color: white !important;\n}\n\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #2B478B !important; \n\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   .highlight-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #354F9E !important; \n\n  font-weight: bold;\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  color: black;\n}\n\n\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\ntd[_ngcontent-%COMP%] {\n  background: #8FA0C4;\n  color: white;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  background: #143374;\n  color: white;\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n  text-align: center;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(odd) {\n  background-color: #2B478B !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #3C5898 !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  background-color: #B0C4DE !important;\n  border: none;\n  color: black;\n  text-align: center;\n}\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\n.done[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n}\n\n.form-control[_ngcontent-%COMP%], .btn[_ngcontent-%COMP%] {\n  border-radius: 5px;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 15px;\n  }\n  .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  border-color: #143374 !important;\n}\n\n.select2-container[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  height: 34px !important;\n}\n\n.select2-container--default[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  border: 1px solid #ccc !important;\n  border-radius: 0px !important;\n}\n\ninput[type=date][_ngcontent-%COMP%]::-webkit-datetime-edit, input[type=date][_ngcontent-%COMP%]::-webkit-inner-spin-button, input[type=date][_ngcontent-%COMP%]::-webkit-clear-button {\n  color: #fff;\n  position: relative;\n}\n\ninput[type=date][_ngcontent-%COMP%]::-webkit-datetime-edit-year-field {\n  position: absolute !important;\n  color: #000;\n  left: 50px;\n}\n\ninput[type=date][_ngcontent-%COMP%]::-webkit-datetime-edit-month-field {\n  position: absolute !important;\n  color: #000;\n  left: 26px;\n}\n\ninput[type=date][_ngcontent-%COMP%]::-webkit-datetime-edit-day-field {\n  position: absolute !important;\n  color: #000;\n  left: 4px;\n}\n\n.unloading-date[_ngcontent-%COMP%] {\n  position: relative;\n}\n\n.unloading-date[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  color: transparent !important;\n  caret-color: transparent;\n}\n\n.unloading-date[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::-webkit-datetime-edit {\n  opacity: 0;\n}\n\n.unloading-date[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 14px;\n  top: 50%;\n  transform: translateY(-50%);\n  pointer-events: none;\n  font-size: 14px;\n  line-height: 1;\n  letter-spacing: normal;\n  color: #243f51;\n  white-space: nowrap;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvY29tcG9uZW50cy9fdW5sb2FkaW5nLWZvcm0uc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy9hcHAvZW1wb2x5ZWUvdW5sb2FkaW5nL3VubG9hZGluZy5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGFBQUE7RUFDQSw2QkFBQTtBQ0NKOztBRElFO0VBQ0Esb0NBQUE7QUNERjs7QURXRTtFQUNBLGNBQUE7RUFDQSxrQkFBQTtFQUNBLG9CQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtBQ1JGOztBRGFFO0VBQ0EsdUJBQUE7RUFDQSxnQkFBQTtBQ1ZGOztBRGFFO0VBR0EsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsYUFBQTtBQ1pGOztBRGdCRTtFQUNJLFdBQUE7RUFDQSx5QkFBQTtBQ2JOOztBRGdCRSw2QkFBQTtBQUNBO0VBQ0ksb0NBQUEsRUFBQSxjQUFBO0VBQ0EsdUJBQUE7QUNiTjs7QURnQkU7RUFDSSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtBQ2JOOztBRGdCRSxzQkFBQTtBQUNBO0VBQ0ksb0NBQUEsRUFBQSwwQkFBQTtFQUNBLFlBQUE7QUNiTjs7QURnQkU7RUFDSSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtBQ2JOOztBRGdCRTtFQUNJLG9DQUFBLEVBQUEsNEJBQUE7RUFDQSxpQkFBQTtFQUNBLFlBQUE7QUNiTjs7QURnQkU7RUFFSSxzQkFBQTtFQUNBLFlBQUE7QUNkTjs7QURpQkUsa0JBQUE7QUFDQTtFQUNJLHFCQUFBO0FDZE47O0FEcUJFO0VBQ0ksbUJBQUE7RUFDQSxZQUFBO0FDbEJOOztBRG9CSTtFQUNFLHVCQUFBO0VBQ0EsZ0JBQUE7QUNqQk47O0FEb0JLO0VBQ0MsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsYUFBQTtBQ2pCTjs7QUR1Qkk7RUFDRSxvQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7QUNwQk47O0FEd0JFO0VBQ0ksb0NBQUE7QUNyQk47O0FEdUJFO0VBQ0ksb0NBQUE7QUNwQk47O0FEc0JFO0VBQ0ksWUFBQTtBQ25CTjs7QURxQkU7RUFDSSxvQ0FBQTtFQUNBLFlBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7QUNsQk47O0FEb0JFO0VBQ0kscUJBQUE7QUNqQk47O0FEb0JFO0VBQ0ksb0NBQUE7RUFDQSx1QkFBQTtBQ2pCTjs7QURzQkU7RUFDQSxrQkFBQTtBQ25CRjs7QURxQkU7RUFDQTtJQUNJLGVBQUE7SUFDQSxhQUFBO0VDbEJKO0VEb0JBO0lBQ0ksV0FBQTtFQ2xCSjtBQUNGO0FEcUJFO0VBQ0Esb0NBQUE7RUFDQSxnQ0FBQTtBQ25CRjs7QUR1QkU7RUFDQSx1QkFBQTtBQ3BCRjs7QURzQkU7RUFDSyxpQ0FBQTtFQUNKLDZCQUFBO0FDbkJIOztBRGdDRTs7O0VBR0UsV0FBQTtFQUNBLGtCQUFBO0FDN0JKOztBRGdDRTtFQUNFLDZCQUFBO0VBQ0EsV0FBQTtFQUNBLFVBQUE7QUM3Qko7O0FEZ0NFO0VBQ0UsNkJBQUE7RUFDQSxXQUFBO0VBQ0EsVUFBQTtBQzdCSjs7QURnQ0U7RUFDRSw2QkFBQTtFQUNBLFdBQUE7RUFDQSxTQUFBO0FDN0JKOztBRG9EQTtFQUFnQixrQkFBQTtBQ2hEaEI7O0FEZ0RrQztFQUFzQiw2QkFBQTtFQUE0Qix3QkFBQTtBQzNDcEY7O0FEMkM0RztFQUE2QyxVQUFBO0FDdkN6Sjs7QUR1Q21LO0VBQXFCLGtCQUFBO0VBQWtCLFVBQUE7RUFBVSxRQUFBO0VBQVEsMkJBQUE7RUFBMkIsb0JBQUE7RUFBb0IsZUFBQTtFQUFlLGNBQUE7RUFBYyxzQkFBQTtFQUFzQixjQUFBO0VBQWMsbUJBQUE7QUMxQjVVIiwic291cmNlc0NvbnRlbnQiOlsiLmN1c3RvbS1yb3cgdGQge1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjY2NjO1xyXG4gIH1cclxuICBcclxuICBcclxuICBcclxuICA6Om5nLWRlZXAgLnNzLW1haW4gLnNzLW11bHRpLXNlbGVjdGVkIC5zcy12YWx1ZXMgLnNzLXZhbHVlIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMDM0RjkyICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIC8vIC5mb3JtLWxhYmVsOjphZnRlciB7XHJcbiAgLy8gY29udGVudDogXCIgKlwiOyBcclxuICAvLyBjb2xvcjogcmVkO1xyXG4gIC8vIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG4gIC8vIH1cclxuICAuZm9ybS1sYWJlbHtcclxuICBjb2xvcjogIzNDM0MzQztcclxuICBmb250LXNpemU6IDE1LjE3cHg7XHJcbiAgZm9udC1mYW1pbHk6IFBvcHBpbnM7XHJcbiAgZm9udC13ZWlnaHQ6IDUwMDtcclxuICB3b3JkLXdyYXA6IGJyZWFrLXdvcmRcclxuICB9XHJcbiAgLy8gbGthZG5jbGthZG5rbmRcclxuICBcclxuICBcclxuICAucHJpbWFyeXtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcclxuICBwb3NpdGlvbjogc3RpY2t5O1xyXG4gIH1cclxuICBcclxuICB0aCB7XHJcbiAgLy8gYmFja2dyb3VuZDogIzE0MzM3NDtcclxuICAvLyBjb2xvcjogd2hpdGU7XHJcbiAgYm9yZGVyLXJhZGl1czogMDtcclxuICB0b3A6IDA7XHJcbiAgcGFkZGluZzogMTBweDtcclxuICB9XHJcbiAgXHJcbiAgXHJcbiAgLnRhYmxlIHtcclxuICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgIGJvcmRlci1jb2xsYXBzZTogY29sbGFwc2U7XHJcbiAgfVxyXG4gIFxyXG4gIC8qIFRhYmxlIEhlYWRlciAoRGFyayBCbHVlKSAqL1xyXG4gIC50YWJsZSB0aGVhZCB0ciB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDsgLyogRGFyayBCbHVlICovXHJcbiAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xyXG4gIH1cclxuICBcclxuICAudGFibGUgdGgge1xyXG4gICAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgfVxyXG4gIFxyXG4gIC8qIE5vcm1hbCBUYWJsZSBSb3dzICovXHJcbiAgLnRhYmxlIHRib2R5IHRyIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50OyAvKiBTbGlnaHRseSBsaWdodGVyIGJsdWUgKi9cclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gIH1cclxuICBcclxuICAudGFibGUgdGJvZHkgdGQge1xyXG4gICAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgfVxyXG4gIFxyXG4gIC50YWJsZSB0Ym9keSAuaGlnaGxpZ2h0LXJvdyB0ZCB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMzNTRGOUUgIWltcG9ydGFudDsgLyogRGlmZmVyZW50IHNoYWRlIG9mIGJsdWUgKi9cclxuICAgICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICB9XHJcbiAgXHJcbiAgLnRhYmxlIHRib2R5IGlucHV0LmZvcm0tY29udHJvbCB7XHJcbiAgICAgIC8vIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDsgXHJcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgICAgIGNvbG9yOiBibGFjaztcclxuICB9XHJcbiAgXHJcbiAgLyogRGVsZXRlIEJ1dHRvbiAqL1xyXG4gIC50ZXh0LWRhbmdlciB7XHJcbiAgICAgIGNvbG9yOiByZWQgIWltcG9ydGFudDtcclxuICB9XHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgdGR7XHJcbiAgICAgIGJhY2tncm91bmQ6ICM4RkEwQzQ7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIH1cclxuICAgIC5wcmltYXJ5e1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcclxuICAgICAgcG9zaXRpb246IHN0aWNreTtcclxuICAgIH1cclxuICBcclxuICAgICB0aCB7XHJcbiAgICAgIGJhY2tncm91bmQ6ICMxNDMzNzQ7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMDtcclxuICAgICAgdG9wOiAwO1xyXG4gICAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgfVxyXG4gIFxyXG4gIFxyXG4gICAgIFxyXG4gIFxyXG4gICAgLnRhYmxlIHRoZWFkIHRyIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xyXG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIH1cclxuICBcclxuICBcclxuICAudGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKG9kZCkge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIC50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQoZXZlbikge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIC50YWJsZSB0Ym9keSB0ZCB7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICB9XHJcbiAgLnRhYmxlIGlucHV0LmZvcm0tY29udHJvbCB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcclxuICAgICAgYm9yZGVyOiBub25lO1xyXG4gICAgICBjb2xvcjogYmxhY2s7XHJcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICB9XHJcbiAgLnRleHQtZGFuZ2VyIHtcclxuICAgICAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xyXG4gIH1cclxuICBcclxuICAuZG9uZSB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxuICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XHJcbiAgXHJcbiAgfVxyXG4gIFxyXG4gIFxyXG4gIC5mb3JtLWNvbnRyb2wsIC5idG4ge1xyXG4gIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICB9XHJcbiAgQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgLmNvbnRhaW5lciB7XHJcbiAgICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgICAgcGFkZGluZzogMTVweDtcclxuICB9XHJcbiAgLmJ0biB7XHJcbiAgICAgIHdpZHRoOiAxMDAlO1xyXG4gIH1cclxuICB9XHJcbiAgXHJcbiAgLmJ0bi1wcmltYXJ5IHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbiAgYm9yZGVyLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIFxyXG4gIFxyXG4gIC5zZWxlY3QyLWNvbnRhaW5lciAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZXtcclxuICBoZWlnaHQ6MzRweCAhaW1wb3J0YW50O1xyXG4gIH1cclxuICAuc2VsZWN0Mi1jb250YWluZXItLWRlZmF1bHQgLnNlbGVjdDItc2VsZWN0aW9uLS1zaW5nbGV7XHJcbiAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjICFpbXBvcnRhbnQ7IFxyXG4gICBib3JkZXItcmFkaXVzOiAwcHggIWltcG9ydGFudDsgXHJcbiAgfVxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIGlucHV0W3R5cGU9XCJkYXRlXCJdOjotd2Via2l0LWRhdGV0aW1lLWVkaXQsXHJcbiAgaW5wdXRbdHlwZT1cImRhdGVcIl06Oi13ZWJraXQtaW5uZXItc3Bpbi1idXR0b24sXHJcbiAgaW5wdXRbdHlwZT1cImRhdGVcIl06Oi13ZWJraXQtY2xlYXItYnV0dG9uIHtcclxuICAgIGNvbG9yOiAjZmZmO1xyXG4gICAgcG9zaXRpb246IHJlbGF0aXZlO1xyXG4gIH1cclxuICBcclxuICBpbnB1dFt0eXBlPVwiZGF0ZVwiXTo6LXdlYmtpdC1kYXRldGltZS1lZGl0LXllYXItZmllbGQge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlICFpbXBvcnRhbnQ7XHJcbiAgICBjb2xvcjogIzAwMDtcclxuICAgIGxlZnQ6IDUwcHg7XHJcbiAgfVxyXG4gIFxyXG4gIGlucHV0W3R5cGU9XCJkYXRlXCJdOjotd2Via2l0LWRhdGV0aW1lLWVkaXQtbW9udGgtZmllbGQge1xyXG4gICAgcG9zaXRpb246IGFic29sdXRlICFpbXBvcnRhbnQ7XHJcbiAgICBjb2xvcjogIzAwMDtcclxuICAgIGxlZnQ6IDI2cHg7XHJcbiAgfVxyXG4gIFxyXG4gIGlucHV0W3R5cGU9XCJkYXRlXCJdOjotd2Via2l0LWRhdGV0aW1lLWVkaXQtZGF5LWZpZWxkIHtcclxuICAgIHBvc2l0aW9uOiBhYnNvbHV0ZSAhaW1wb3J0YW50O1xyXG4gICAgY29sb3I6ICMwMDA7XHJcbiAgICBsZWZ0OiA0cHg7XHJcbiAgfVxyXG4gIFxyXG4gIFxyXG4gIFxyXG4gIC8vIC5zZWxlY3QyLWNvbnRhaW5lci0tZGVmYXVsdC5zZWxlY3QyLWNvbnRhaW5lci0tZm9jdXMgLnNlbGVjdDItc2VsZWN0aW9uLS1tdWx0aXBsZSB7XHJcbiAgLy8gICBib3JkZXI6IHNvbGlkICNiZDI0MjQgMXB4O1xyXG4gIC8vICAgb3V0bGluZTogMDtcclxuICAvLyAgIHdpZHRoOiA1NHB4IWltcG9ydGFudDtcclxuICAvLyB9XHJcbiAgLy8gc2VsZWN0LmZvcm0tY29udHJvbCB7XHJcbiAgLy8gICB3aWR0aDogMjByZW0gIWltcG9ydGFudDtcclxuICBcclxuICAvLyB9XHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcbiAgXHJcbi51bmxvYWRpbmctZGF0ZXtwb3NpdGlvbjpyZWxhdGl2ZX0udW5sb2FkaW5nLWRhdGUgaW5wdXR7Y29sb3I6dHJhbnNwYXJlbnQhaW1wb3J0YW50O2NhcmV0LWNvbG9yOnRyYW5zcGFyZW50fS51bmxvYWRpbmctZGF0ZSBpbnB1dDo6LXdlYmtpdC1kYXRldGltZS1lZGl0e29wYWNpdHk6MH0udW5sb2FkaW5nLWRhdGUgc3Bhbntwb3NpdGlvbjphYnNvbHV0ZTtsZWZ0OjE0cHg7dG9wOjUwJTt0cmFuc2Zvcm06dHJhbnNsYXRlWSgtNTAlKTtwb2ludGVyLWV2ZW50czpub25lO2ZvbnQtc2l6ZToxNHB4O2xpbmUtaGVpZ2h0OjE7bGV0dGVyLXNwYWNpbmc6bm9ybWFsO2NvbG9yOiMyNDNmNTE7d2hpdGUtc3BhY2U6bm93cmFwfVxyXG4iLCIuY3VzdG9tLXJvdyB0ZCB7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjY2NjO1xufVxuXG46Om5nLWRlZXAgLnNzLW1haW4gLnNzLW11bHRpLXNlbGVjdGVkIC5zcy12YWx1ZXMgLnNzLXZhbHVlIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzAzNEY5MiAhaW1wb3J0YW50O1xufVxuXG4uZm9ybS1sYWJlbCB7XG4gIGNvbG9yOiAjM0MzQzNDO1xuICBmb250LXNpemU6IDE1LjE3cHg7XG4gIGZvbnQtZmFtaWx5OiBQb3BwaW5zO1xuICBmb250LXdlaWdodDogNTAwO1xuICB3b3JkLXdyYXA6IGJyZWFrLXdvcmQ7XG59XG5cbi5wcmltYXJ5IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogYnJvd247XG4gIHBvc2l0aW9uOiBzdGlja3k7XG59XG5cbnRoIHtcbiAgYm9yZGVyLXJhZGl1czogMDtcbiAgdG9wOiAwO1xuICBwYWRkaW5nOiAxMHB4O1xufVxuXG4udGFibGUge1xuICB3aWR0aDogMTAwJTtcbiAgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTtcbn1cblxuLyogVGFibGUgSGVhZGVyIChEYXJrIEJsdWUpICovXG4udGFibGUgdGhlYWQgdHIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7IC8qIERhcmsgQmx1ZSAqL1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbn1cblxuLnRhYmxlIHRoIHtcbiAgcGFkZGluZzogMTBweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xufVxuXG4vKiBOb3JtYWwgVGFibGUgUm93cyAqL1xuLnRhYmxlIHRib2R5IHRyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50OyAvKiBTbGlnaHRseSBsaWdodGVyIGJsdWUgKi9cbiAgY29sb3I6IHdoaXRlO1xufVxuXG4udGFibGUgdGJvZHkgdGQge1xuICBwYWRkaW5nOiAxMHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG59XG5cbi50YWJsZSB0Ym9keSAuaGlnaGxpZ2h0LXJvdyB0ZCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzNTRGOUUgIWltcG9ydGFudDsgLyogRGlmZmVyZW50IHNoYWRlIG9mIGJsdWUgKi9cbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnRhYmxlIHRib2R5IGlucHV0LmZvcm0tY29udHJvbCB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG4gIGNvbG9yOiBibGFjaztcbn1cblxuLyogRGVsZXRlIEJ1dHRvbiAqL1xuLnRleHQtZGFuZ2VyIHtcbiAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xufVxuXG50ZCB7XG4gIGJhY2tncm91bmQ6ICM4RkEwQzQ7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnByaW1hcnkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcbiAgcG9zaXRpb246IHN0aWNreTtcbn1cblxudGgge1xuICBiYWNrZ3JvdW5kOiAjMTQzMzc0O1xuICBjb2xvcjogd2hpdGU7XG4gIGJvcmRlci1yYWRpdXM6IDA7XG4gIHRvcDogMDtcbiAgcGFkZGluZzogMTBweDtcbn1cblxuLnRhYmxlIHRoZWFkIHRyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4udGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKG9kZCkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQoZXZlbikge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0Ym9keSB0ZCB7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnRhYmxlIGlucHV0LmZvcm0tY29udHJvbCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcbiAgYm9yZGVyOiBub25lO1xuICBjb2xvcjogYmxhY2s7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLnRleHQtZGFuZ2VyIHtcbiAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xufVxuXG4uZG9uZSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcbiAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG59XG5cbi5mb3JtLWNvbnRyb2wsIC5idG4ge1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG59XG5cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuY29udGFpbmVyIHtcbiAgICBtYXgtd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogMTVweDtcbiAgfVxuICAuYnRuIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgfVxufVxuLmJ0bi1wcmltYXJ5IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBib3JkZXItY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcbn1cblxuLnNlbGVjdDItY29udGFpbmVyIC5zZWxlY3QyLXNlbGVjdGlvbi0tc2luZ2xlIHtcbiAgaGVpZ2h0OiAzNHB4ICFpbXBvcnRhbnQ7XG59XG5cbi5zZWxlY3QyLWNvbnRhaW5lci0tZGVmYXVsdCAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZSB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2MgIWltcG9ydGFudDtcbiAgYm9yZGVyLXJhZGl1czogMHB4ICFpbXBvcnRhbnQ7XG59XG5cbmlucHV0W3R5cGU9ZGF0ZV06Oi13ZWJraXQtZGF0ZXRpbWUtZWRpdCxcbmlucHV0W3R5cGU9ZGF0ZV06Oi13ZWJraXQtaW5uZXItc3Bpbi1idXR0b24sXG5pbnB1dFt0eXBlPWRhdGVdOjotd2Via2l0LWNsZWFyLWJ1dHRvbiB7XG4gIGNvbG9yOiAjZmZmO1xuICBwb3NpdGlvbjogcmVsYXRpdmU7XG59XG5cbmlucHV0W3R5cGU9ZGF0ZV06Oi13ZWJraXQtZGF0ZXRpbWUtZWRpdC15ZWFyLWZpZWxkIHtcbiAgcG9zaXRpb246IGFic29sdXRlICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiAjMDAwO1xuICBsZWZ0OiA1MHB4O1xufVxuXG5pbnB1dFt0eXBlPWRhdGVdOjotd2Via2l0LWRhdGV0aW1lLWVkaXQtbW9udGgtZmllbGQge1xuICBwb3NpdGlvbjogYWJzb2x1dGUgIWltcG9ydGFudDtcbiAgY29sb3I6ICMwMDA7XG4gIGxlZnQ6IDI2cHg7XG59XG5cbmlucHV0W3R5cGU9ZGF0ZV06Oi13ZWJraXQtZGF0ZXRpbWUtZWRpdC1kYXktZmllbGQge1xuICBwb3NpdGlvbjogYWJzb2x1dGUgIWltcG9ydGFudDtcbiAgY29sb3I6ICMwMDA7XG4gIGxlZnQ6IDRweDtcbn1cblxuLnVubG9hZGluZy1kYXRlIHtcbiAgcG9zaXRpb246IHJlbGF0aXZlO1xufVxuXG4udW5sb2FkaW5nLWRhdGUgaW5wdXQge1xuICBjb2xvcjogdHJhbnNwYXJlbnQgIWltcG9ydGFudDtcbiAgY2FyZXQtY29sb3I6IHRyYW5zcGFyZW50O1xufVxuXG4udW5sb2FkaW5nLWRhdGUgaW5wdXQ6Oi13ZWJraXQtZGF0ZXRpbWUtZWRpdCB7XG4gIG9wYWNpdHk6IDA7XG59XG5cbi51bmxvYWRpbmctZGF0ZSBzcGFuIHtcbiAgcG9zaXRpb246IGFic29sdXRlO1xuICBsZWZ0OiAxNHB4O1xuICB0b3A6IDUwJTtcbiAgdHJhbnNmb3JtOiB0cmFuc2xhdGVZKC01MCUpO1xuICBwb2ludGVyLWV2ZW50czogbm9uZTtcbiAgZm9udC1zaXplOiAxNHB4O1xuICBsaW5lLWhlaWdodDogMTtcbiAgbGV0dGVyLXNwYWNpbmc6IG5vcm1hbDtcbiAgY29sb3I6ICMyNDNmNTE7XG4gIHdoaXRlLXNwYWNlOiBub3dyYXA7XG59Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=src_app_empolyee_unloading_unloading_component_ts.js.map