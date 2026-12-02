"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_SubAdmin_sub-loading_sub-loading_component_ts"],{

/***/ 76460:
/*!***************************************************************!*\
  !*** ./src/app/SubAdmin/sub-loading/sub-loading.component.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SubLoadingComponent: () => (/* binding */ SubLoadingComponent)
/* harmony export */ });
/* harmony import */ var D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./node_modules/@babel/runtime/helpers/esm/asyncToGenerator.js */ 89204);
/* harmony import */ var src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../shared/route-cities.module */ 36805);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_12__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_10__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _zxing_ngx_scanner__WEBPACK_IMPORTED_MODULE_14__ = __webpack_require__(/*! @zxing/ngx-scanner */ 42739);
/* harmony import */ var file_saver__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! file-saver */ 85841);
/* harmony import */ var file_saver__WEBPACK_IMPORTED_MODULE_2___default = /*#__PURE__*/__webpack_require__.n(file_saver__WEBPACK_IMPORTED_MODULE_2__);
/* harmony import */ var primeng_ripple__WEBPACK_IMPORTED_MODULE_13__ = __webpack_require__(/*! primeng/ripple */ 30078);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ../../USER/header/header.component */ 36986);
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! ../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _sub_loadingreport_sub_loadingreport_component__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! ../sub-loadingreport/sub-loadingreport.component */ 66124);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var src_app_service_token_service__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! src/app/service/token.service */ 37074);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_11__ = __webpack_require__(/*! ngx-toastr */ 54285);





















const _c0 = ["selectElem"];
const _c1 = ["branchselect"];
const _c2 = ["SelectVechicle"];
const _c3 = ["demoSelect"];
const _c4 = ["printTable"];
function SubLoadingComponent_option_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r15 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", city_r15.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", city_r15.cityName, " ");
  }
}
function SubLoadingComponent_option_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r16 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", city_r16.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate1"](" ", city_r16.cityName, " ");
  }
}
function SubLoadingComponent_option_38_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const branch_r17 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", branch_r17.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](branch_r17.name);
  }
}
function SubLoadingComponent_i_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r19 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "i", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SubLoadingComponent_i_44_Template_i_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r19);
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r18.printSection());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SubLoadingComponent_i_45_Template(rf, ctx) {
  if (rf & 1) {
    const _r21 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "i", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SubLoadingComponent_i_45_Template_i_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r21);
      const ctx_r20 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r20.ExportExel());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SubLoadingComponent_div_46_Template(rf, ctx) {
  if (rf & 1) {
    const _r23 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 42)(1, "div", 43)(2, "zxing-scanner", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("scanSuccess", function SubLoadingComponent_div_46_Template_zxing_scanner_scanSuccess_2_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r23);
      const ctx_r22 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r22.handleQrCodeResult($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "button", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SubLoadingComponent_div_46_Template_button_click_3_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r23);
      const ctx_r24 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r24.closeScanner());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4, "Close");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("torch", false)("tryHarder", true);
  }
}
function SubLoadingComponent_div_47_tr_31_Template(rf, ctx) {
  if (rf & 1) {
    const _r30 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "tr")(1, "td")(2, "input", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("change", function SubLoadingComponent_div_47_tr_31_Template_input_change_2_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r30);
      const row_r27 = restoredCtx.$implicit;
      const ctx_r29 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r29.onGrnNoChange($event, row_r27.grnNo));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](5, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](7, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](9, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](10);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](13, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](14);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](15, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](16);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](17, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](18);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](19, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](20, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](23);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "td");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const row_r27 = ctx.$implicit;
    const i_r28 = ctx.index;
    const ctx_r26 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"](2);
    let tmp_0_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("checked", (tmp_0_0 = ctx_r26.form1.get("grnNo")) == null ? null : tmp_0_0.value.includes(row_r27.grnNo));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](i_r28 + 1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.lrNumber);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.pickUpBranchname);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.dropBranchname);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.senderName);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.receiverName);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.toCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind2"](19, 12, row_r27.bookingDate, "dd-MM-yyyy"));
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.bookingType);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.totalQuantity);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](row_r27.totalCharge);
  }
}
function SubLoadingComponent_div_47_Template(rf, ctx) {
  if (rf & 1) {
    const _r32 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 46, 47)(2, "table", 48)(3, "thead")(4, "tr")(5, "th")(6, "input", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("change", function SubLoadingComponent_div_47_Template_input_change_6_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵrestoreView"](_r32);
      const ctx_r31 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵresetView"](ctx_r31.onSelectAllChange($event));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](7, " Select All");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](8, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9, "S.No");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](10, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](11, "LR No");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](12, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, "Book by Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](15, "Drop Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](16, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](17, "Sender Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](18, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](19, "Receiver");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](20, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21, "City Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](23, "Transaction Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](24, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](25, "Paid Type");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](27, "Qty");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](28, "th");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](29, "Charge");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](30, "tbody");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](31, SubLoadingComponent_div_47_tr_31_Template, 26, 15, "tr", 50);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("checked", ctx_r9.allSelected);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](25);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx_r9.data);
  }
}
function SubLoadingComponent_option_58_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "option", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const vehicle_r33 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("value", vehicle_r33.vehicleNo);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtextInterpolate"](vehicle_r33.vehicleNo);
  }
}
function SubLoadingComponent_div_59_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, " Vehicle Number is required. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SubLoadingComponent_div_64_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Conductor Name is required.");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SubLoadingComponent_div_64_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Must be at least 3 characters.");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SubLoadingComponent_div_64_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, SubLoadingComponent_div_64_div_1_Template, 2, 0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, SubLoadingComponent_div_64_div_2_Template, 2, 0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    let tmp_0_0;
    let tmp_1_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", (tmp_0_0 = ctx_r13.form1.get("driverName")) == null ? null : tmp_0_0.errors == null ? null : tmp_0_0.errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", (tmp_1_0 = ctx_r13.form1.get("driverName")) == null ? null : tmp_1_0.errors == null ? null : tmp_1_0.errors["minlength"]);
  }
}
function SubLoadingComponent_div_69_div_1_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Conductor Number is required.");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SubLoadingComponent_div_69_div_2_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](1, "Must be 10 digits.");
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
}
function SubLoadingComponent_div_69_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](0, "div", 51);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](1, SubLoadingComponent_div_69_div_1_Template, 2, 0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](2, SubLoadingComponent_div_69_div_2_Template, 2, 0, "div", 52);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r14 = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵnextContext"]();
    let tmp_0_0;
    let tmp_1_0;
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", (tmp_0_0 = ctx_r14.form1.get("driverNo")) == null ? null : tmp_0_0.errors == null ? null : tmp_0_0.errors["required"]);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", (tmp_1_0 = ctx_r14.form1.get("driverNo")) == null ? null : tmp_1_0.errors == null ? null : tmp_1_0.errors["pattern"]);
  }
}
class SubLoadingComponent {
  constructor(api, token, fb, router, activeroute, toast, zone) {
    this.api = api;
    this.token = token;
    this.fb = fb;
    this.router = router;
    this.activeroute = activeroute;
    this.toast = toast;
    this.zone = zone;
    this.vehicle = {};
    this.searchTerm = ''; // For binding with input field
    this.idselectmsg = '';
    this.errorMessage = '';
    this.LoadSuccess = false;
    this.allSelected = true;
    this.qrdata = '';
    this.showScanner = false;
    this.originCitiesReady = false;
    this.originBranchesReady = false;
    this.originProfileReady = false;
    this.originApplied = false;
    this.isSavingParcel = false;
    this.form = this.fb.group({
      startDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      endDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      fromCity: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      toCity: this.fb.array([]),
      pickUpBranch: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required]
    });
    this.form1 = this.fb.group({
      loadingType: ['offload'],
      fromBranch: [''],
      toBranch: [''],
      vehicalNumber: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required],
      driverName: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.minLength(3)]],
      driverNo: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.Validators.pattern('^[0-9]{10}$')]],
      fromBookingDate: [''],
      toBookingDate: [''],
      fromCity: [''],
      // userName:['Test'],
      senderName: [''],
      toCity: this.fb.array([]),
      grnNo: this.fb.array([]),
      lrNumber: this.fb.array([])
    });
  }
  ngOnInit() {
    this.form.get('fromCity')?.valueChanges.subscribe(city => this.onFromcitySelect({
      target: {
        value: city
      }
    }));
    this.form.get('pickUpBranch')?.valueChanges.subscribe(() => this.clearOriginParcels());
    this.searchTerm = this.activeroute.snapshot.params['grnNo'];
    this.adminData = this.token.getToken();
    this.getCities();
    this.getVehicleData();
    this.branchData();
    this.getProfileData();
  }
  getTodayDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    return `${year}-${month}-${day}`; // yyyy-MM-dd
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
        this.toast.error('Failed to fetch cities data.', 'Error');
      }
    });
  }
  onToCityChange(event) {
    const selectedOptions = Array.from(event.target.selectedOptions).map(option => option.value);
    const toCityArray = this.form.get('toCity');
    toCityArray.clear(); // ÃƒÆ’Ã‚Â¢Ãƒâ€¦Ã¢â‚¬Å“ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ Clear old values before updating
    selectedOptions.forEach(city => toCityArray.push(new _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControl(city)));
  }
  onLoad() {
    if (this.form.invalid) {
      this.form.markAllAsTouched(); // Trigger all validations
      return;
    }
    const today = this.getTodayDateString();
    const formValues = this.form.value;
    const payload = {
      startDate: formValues.startDate || today,
      endDate: formValues.endDate || today
    };
    if (formValues.fromCity) {
      payload.fromCity = formValues.fromCity;
    }
    if (formValues.toCity && formValues.toCity.length > 0) {
      payload.toCity = formValues.toCity;
    }
    if (formValues.pickUpBranch) {
      payload.pickUpBranch = formValues.pickUpBranch;
    }
    this.api.FilterParcelLoading(payload).subscribe({
      next: response => {
        this.toast.success('Parcel Load successful', 'Success');
        this.data = Array.isArray(response) ? response : Array.isArray(response?.data) ? response.data : [];
        this.LoadSuccess = true;
        if (this.data.length > 0) {
          this.form1.patchValue({
            fromBranch: this.data[0].pickUpBranch,
            toBranch: this.data[0].dropBranch,
            fromBookingDate: this.form.value.startDate,
            toBookingDate: this.form.value.endDate,
            fromCity: this.form.value.fromCity,
            senderName: this.data[0]?.senderName || ''
          });
          this.setFormArray('toCity', this.data.map(d => d.toCity));
          this.setFormArray('grnNo', this.data.map(d => d.grnNo));
          this.setFormArray('lrNumber', this.data.map(d => d.lrNumber));
        }
      },
      error: error => {
        console.error('Parcel Load Error:', error);
        const errorMessage = error?.error?.message || error?.message || 'An error occurred during parcel load.';
        this.router.navigateByUrl('/', {
          skipLocationChange: true
        }).then(() => {
          this.router.navigate(['/sub-loading']);
          this.toast.error(errorMessage, "Parcel Load Failed");
        });
      }
    });
  }
  setFormArray(controlName, values) {
    const formArray = this.form1.get(controlName);
    formArray.clear(); // ÃƒÆ’Ã‚Â¢Ãƒâ€¦Ã¢â‚¬Å“ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ Clear previous values
    values.forEach(value => {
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
    // ÃƒÆ’Ã‚Â¢Ãƒâ€¦Ã¢â‚¬Å“ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ Update "Select All" status based on selected values
    this.allSelected = this.data.length === formArray.value.length;
  }
  // ÃƒÆ’Ã‚Â¢Ãƒâ€¦Ã¢â‚¬Å“ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ Handle "Select All" checkbox
  onSelectAllChange(event) {
    const formArray = this.form1.get('grnNo');
    if (event.target.checked) {
      // ÃƒÆ’Ã‚Â¢Ãƒâ€¦Ã¢â‚¬Å“ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ Select all if checked
      this.data.forEach(row => {
        if (!formArray.value.includes(row.grnNo)) {
          formArray.push(this.fb.control(row.grnNo));
        }
      });
    } else {
      // ÃƒÆ’Ã‚Â¢Ãƒâ€¦Ã¢â‚¬Å“ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ Deselect all if unchecked
      formArray.clear();
    }
    // ÃƒÆ’Ã‚Â¢Ãƒâ€¦Ã¢â‚¬Å“ÃƒÂ¢Ã¢â€šÂ¬Ã‚Â¦ Update "Select All" status
    this.allSelected = event.target.checked;
  }
  ngAfterViewInit() {
    // Initialize SlimSelect
    new SlimSelect({
      select: this.demoSelect.nativeElement
    });
    setTimeout(() => {
      this.initOriginSelectors();
      // Initialize select2 for Vehicle Number
      $(this.SelectVechicle.nativeElement).select2();
      $(this.SelectVechicle.nativeElement).on('select2:select', event => {
        const selectedVehicle = event.params.data.id;
        this.form1.patchValue({
          vehicalNumber: selectedVehicle
        });
        this.form1.get('vehicalNumber')?.markAsTouched(); // ensure validation triggers
      });
    }, 0);
  }
  getProfileData() {
    this.api.GetProfileData().subscribe(res => {
      this.loadingProfile = res;
      this.originProfileReady = true;
      this.pfdata = res;
      this.fromCityValue = res.branchId?.city;
      this.applyLoadingOrigin();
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
  // getQRdata(id: any) {
  //   this.api.GetQrGRNnumber(id).subscribe((res: any) => {
  //     console.log(res, 'qrdata');
  //     let newData: any[] = [];
  //     // Handle both object and array data responses
  //     if (Array.isArray(res)) {
  //       newData = res;
  //     } else if (res && typeof res === 'object') {
  //       // If it has grnNo or any parcel identifiers, push it even if success is false
  //       if (res.grnNo || res.lrNumber) {
  //         newData = [res];
  //       }
  //     }
  //     // Merge data to the table
  //     if (newData.length > 0) {
  //       this.data = [...new Map([...(Array.isArray(this.data) ? this.data : []), ...newData].filter((row:any)=>Number(row.bookingStatus) === 0).map((row:any)=>[String(row.grnNo), row])).values()];
  //       this.form1.patchValue({
  //         senderName: this.data[0]?.senderName || ''
  //       });
  //       this.setFormArray('grnNo', this.data.map((d: any) => d.grnNo));
  //       this.setFormArray('lrNumber', this.data.map((d: any) => d.lrNumber));
  //     }
  //     // Show toast depending on success/failure
  //     if (res.success) {
  //       this.toast.success(res.message || 'Parcel loaded successfully', 'Success');
  //     } else {
  //       this.toast.success(res.message || 'Parcel loaded successfully', 'Success');
  //     }
  //   }, err => {
  //     this.toast.error('Parcel already loaded', 'Error');
  //   });
  // }
  getQRdata(id) {
    this.api.GetQrGRNnumber(id).subscribe(res => {
      let newData = [];
      if (Array.isArray(res)) {
        newData = res;
      } else if (res && typeof res === 'object') {
        if (res.grnNo || res.lrNumber) {
          newData = [res];
        }
      }
      if (newData.length > 0) {
        this.data = [...new Map([...(Array.isArray(this.data) ? this.data : []), ...newData].filter(row => Number(row.bookingStatus) === 0).map(row => [String(row.grnNo), row])).values()];
        const qr = this.data[0];
        // Patch all required fields from QR
        this.form1.patchValue({
          senderName: qr?.senderName || '',
          fromCity: qr?.fromCity || '',
          toCity: [qr?.toCity || ''],
          fromBranch: qr?.pickUpBranch || '',
          toBranch: qr?.dropBranch || '',
          fromBookingDate: qr?.ltDate?.split('T')[0] || '',
          toBookingDate: qr?.bookingDate?.split('T')[0] || ''
        });
        this.setFormArray('grnNo', this.data.map(d => d.grnNo));
        this.setFormArray('lrNumber', this.data.map(d => d.lrNumber));
      }
      if (res.success) {
        this.toast.success(res.message || 'Parcel loaded successfully', 'Success');
      } else {
        this.toast.success(res.message || 'Parcel loaded successfully', 'Success');
      }
    }, () => {
      this.toast.error('Parcel already loaded', 'Error');
    });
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
      for (const [ref, key] of [[this.selectElem, 'fromCity'], [this.branchselect, 'pickUpBranch']]) if (ref?.nativeElement) $(ref.nativeElement).val(this.form.get(key)?.value || '').trigger('change.select2');
    }, 0);
  }
  initOriginSelectors() {
    for (const [ref, key] of [[this.selectElem, 'fromCity'], [this.branchselect, 'pickUpBranch']]) {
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
    if (this.form.get('fromCity')?.value) return;
    const assigned = this.assignedLoadingBranch;
    const candidates = this.token.isAdmin() ? [...(this.branchdata || [])].sort((a, b) => Number(b.branchType === 'main') - Number(a.branchType === 'main') || String(a._id).localeCompare(String(b._id))) : [];
    const branch = assigned || candidates[0];
    const city = this.originCityChoices.find(row => String(row.cityName).trim().toLowerCase() === String(branch?.city || '').trim().toLowerCase());
    if (!city) return;
    this.form.patchValue({
      fromCity: city.cityName
    });
    if (branch && (this.tbcdata || []).some(row => row.branchUniqueId === branch.branchUniqueId)) this.form.patchValue({
      pickUpBranch: branch.branchUniqueId
    });
    this.syncLoadingSelectors();
  }
  clearOriginParcels() {
    this.data = null;
    this.LoadSuccess = false;
    this.form1.patchValue({
      fromCity: '',
      fromBranch: '',
      toBranch: ''
    });
    for (const key of ['grnNo', 'lrNumber', 'toCity']) this.form1.get(key)?.clear();
  }
  onFromcitySelect(event) {
    let city = String(event?.target?.value || '');
    const assigned = this.assignedLoadingBranch;
    if (!this.token.isAdmin() && assigned && city.trim().toLowerCase() !== String(assigned.city).trim().toLowerCase()) city = this.originCityChoices[0]?.cityName || '';
    if (this.form.get('fromCity')?.value !== city) {
      this.form.patchValue({
        fromCity: city
      });
      return;
    }
    this.clearOriginParcels();
    this.tbcdata = (this.branchdata || []).filter(branch => String(branch.city).trim().toLowerCase() === city.trim().toLowerCase() && (this.token.isAdmin() || String(branch._id) === String(assigned?._id)));
    if (!(this.tbcdata || []).some(branch => branch.branchUniqueId === this.form.get('pickUpBranch')?.value)) this.form.patchValue({
      pickUpBranch: ''
    });
    this.syncLoadingSelectors();
  }
  ParcelLoad() {
    if (this.isSavingParcel) return;
    const selectedIds = new Set((this.form1.get('grnNo')?.value || []).map(id => String(id)));
    const selectedRows = (Array.isArray(this.data) ? this.data : []).filter(row => selectedIds.has(String(row.grnNo)));
    if (!selectedRows.length) {
      this.toast.warning('Load parcels and select at least one parcel before saving.', 'Select parcels');
      return;
    }
    this.setFormArray('grnNo', selectedRows.map(row => row.grnNo));
    this.setFormArray('lrNumber', selectedRows.map(row => row.lrNumber));
    this.setFormArray('toCity', [...new Set(selectedRows.map(row => row.toCity))]);
    this.form1.patchValue({
      fromCity: this.form.get('fromCity')?.value,
      fromBranch: this.form.get('pickUpBranch')?.value
    });
    if (this.form1.invalid) {
      this.form1.markAllAsTouched(); // show errors
      this.toast.warning('Please fill required fields correctly.', 'Validation');
      return;
    }
    const payload = {
      loadingType: this.form1.value.loadingType,
      fromBranch: this.form1.value.fromBranch,
      toBranch: this.form1.value.toBranch,
      vehicalNumber: this.form1.value.vehicalNumber,
      driverName: this.form1.value.driverName,
      driverNo: this.form1.value.driverNo,
      fromBookingDate: this.form1.value.fromBookingDate,
      toBookingDate: this.form1.value.toBookingDate,
      fromCity: this.form1.value.fromCity,
      senderName: this.form1.value.senderName,
      toCity: this.form1.value.toCity,
      grnNo: this.form1.value.grnNo,
      lrNumber: this.form1.value.lrNumber
    };
    this.isSavingParcel = true;
    this.api.ParcelLoading(payload).subscribe({
      next: () => {
        this.clearOriginParcels();
        this.isSavingParcel = false;
        this.toast.success('Parcel loaded successfully', 'Success');
        setTimeout(() => {
          this.router.navigateByUrl('/', {
            skipLocationChange: true
          }).then(() => {
            this.router.navigate(['/sub-loading']);
          });
        }, 1000);
      },
      error: error => {
        this.isSavingParcel = false;
        console.error('Parcel loading failed:', error);
        this.toast.error(error?.error?.message || 'Parcel Loading Failed. Please try again', 'Error');
      }
    });
  }
  getVehicleData() {
    this.api.getData('Vehicle').subscribe({
      next: response => {
        this.vehicle = response;
      },
      error: error => {
        console.error('Error fetching vehicle data:', error);
      }
    });
  }
  branchData() {
    this.api.getData('branch').subscribe({
      next: response => {
        this.branchdata = response;
        this.originBranchesReady = true;
        this.onFromcitySelect({
          target: {
            value: this.form.get('fromCity')?.value
          }
        });
        this.applyLoadingOrigin(); // Ensure response contains an array of branches
      },

      error: error => {
        console.error('Error fetching branch data:', error);
      }
    });
  }
  printSection() {
    const printContents = this.printTable.nativeElement.innerHTML;
    const WindowPrt = window.open('', '', 'left=0,top=0,width=800,height=900,toolbar=0,scrollbars=0,status=0');
    if (WindowPrt) {
      WindowPrt.document.write(`
            <html>
              <head>
                <title>Print</title>
                <style>
                  table {
                    width: 100%;
                    border-collapse: collapse;
                  }
                  th, td {
                    border: 1px solid #000;
                    padding: 8px;
                    text-align: left;
                    font-family: Arial, sans-serif;
                    font-size: 12px;
                  }
                  th {
                    background-color: #f2f2f2;
                  }
                  input[type="checkbox"] {
                    display: none; /* Hide checkboxes in print */
                  }
                </style>
              </head>
              <body onload="window.print(); window.close();">
                ${printContents}
              </body>
            </html>
          `);
      WindowPrt.document.close();
    }
  }
  ExportExel() {
    var _this = this;
    return (0,D_Ciyash_Company_cargo_crm_frontend_node_modules_babel_runtime_helpers_esm_asyncToGenerator_js__WEBPACK_IMPORTED_MODULE_0__["default"])(function* () {
      const XLSX = yield __webpack_require__.e(/*! import() */ "node_modules_xlsx_xlsx_mjs").then(__webpack_require__.bind(__webpack_require__, /*! xlsx */ 13857));
      const ws = XLSX.utils.table_to_sheet(_this.printTable.nativeElement);
      const wb = XLSX.utils.book_new();
      XLSX.utils.book_append_sheet(wb, ws, 'Bookings');
      const excelBuffer = XLSX.write(wb, {
        bookType: 'xlsx',
        type: 'array'
      });
      const blob = new Blob([excelBuffer], {
        type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
      });
      file_saver__WEBPACK_IMPORTED_MODULE_2__.saveAs(blob, `ParcelBooking_${new Date().toISOString().slice(0, 10)}.xlsx`);
    })();
  }
  static {
    this.ɵfac = function SubLoadingComponent_Factory(t) {
      return new (t || SubLoadingComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_6__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](src_app_service_token_service__WEBPACK_IMPORTED_MODULE_7__.TokenService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_10__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_11__.ToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_8__.NgZone));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineComponent"]({
      type: SubLoadingComponent,
      selectors: [["app-sub-loading"]],
      viewQuery: function SubLoadingComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c1, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c2, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c3, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵviewQuery"](_c4, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.selectElem = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.branchselect = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.SelectVechicle = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.demoSelect = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵloadQuery"]()) && (ctx.printTable = _t.first);
        }
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵStandaloneFeature"]],
      decls: 74,
      vars: 20,
      consts: [[1, "text-center", "mb-4", "pt-5", 2, "color", "#3C3C3C", "font-size", "20px", "font-family", "Poppins", "font-weight", "500", "text-decoration", "underline", "margin-top", "5%", "word-wrap", "break-word"], [1, "container", "pt-5", "pb-5", 2, "border", "1px solid #7C7C7C"], [1, "container"], [3, "formGroup"], [1, "row", "g-3"], [1, "col-md-4", "col-sm-12"], [1, "form-label"], ["type", "date", "formControlName", "startDate", 1, "form-control", "form-control-sm"], ["formControlName", "fromCity", 1, "form-control", "select2"], ["selectElem", ""], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["multiple", "", 1, "form-control", 3, "routeOrigin", "routeCitySelection", "change"], ["demoSelect", ""], [1, "row", "g-3", "align-items-end"], [1, "col-12", "col-md-6", "col-lg-3"], ["type", "date", "formControlName", "endDate", 1, "form-control", "form-control-sm"], ["formControlName", "pickUpBranch", 1, "form-select", "form-select-sm"], ["branchselect", ""], [1, "col-12", "col-sm-6", "col-lg-3", "d-flex", "align-items-center", "gap-3"], ["pRipple", "", 1, "btn", "btn-primary", "btn-sm", "w-100", 3, "click"], ["src", "assets/scanner.png", "alt", "Scan QR", 2, "width", "30px", "height", "30px", "cursor", "pointer", 3, "click"], [1, "col-12", "col-sm-6", "col-lg-3", "d-flex", "gap-3", "justify-content-lg-start", "justify-content-sm-end", "justify-content-start"], ["class", "fa fa-print", "style", "font-size: 30px; cursor: pointer; color: green;", "aria-hidden", "true", 3, "click", 4, "ngIf"], ["class", "fa fa-file-excel-o", "style", "font-size: 26px; cursor: pointer; color: green; margin-top: 3px;", "aria-hidden", "true", 3, "click", 4, "ngIf"], ["style", "position: fixed; top: 0; left: 0; background: rgba(0,0,0,0.5); width: 100%; height: 100%; z-index: 1050;", 4, "ngIf"], ["class", "table-responsive mt-4", 4, "ngIf"], [1, "container", "pb-3"], [1, "row", "pt-3"], [1, "col-md-3", "col-sm-12"], ["formControlName", "vehicalNumber", 1, "form-select", "form-select-sm", "mb-3"], ["SelectVechicle", ""], ["value", "", "selected", ""], ["class", "text-danger", 4, "ngIf"], ["type", "text", "placeholder", "Enter Conductor Name", "formControlName", "driverName", 1, "form-control", "form-select-sm"], ["type", "text", "placeholder", "Enter Conductor Number", "domesticPhone", "", "maxlength", "10", "inputmode", "numeric", "formControlName", "driverNo", 1, "form-control", "form-select-sm"], [1, "col-md-3", "col-sm-12", 2, "margin-top", "31px"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 2, "width", "10rem", 3, "disabled", "click"], [3, "embedded"], [3, "value"], ["aria-hidden", "true", 1, "fa", "fa-print", 2, "font-size", "30px", "cursor", "pointer", "color", "green", 3, "click"], ["aria-hidden", "true", 1, "fa", "fa-file-excel-o", 2, "font-size", "26px", "cursor", "pointer", "color", "green", "margin-top", "3px", 3, "click"], [2, "position", "fixed", "top", "0", "left", "0", "background", "rgba(0,0,0,0.5)", "width", "100%", "height", "100%", "z-index", "1050"], [2, "margin", "10% auto", "background", "white", "padding", "20px", "width", "90%", "max-width", "400px"], [3, "torch", "tryHarder", "scanSuccess"], [1, "btn", "btn-secondary", "btn-sm", "mt-3", 3, "click"], [1, "table-responsive", "mt-4"], ["printTable", ""], [1, "table", "table-bordered", "table-striped"], ["type", "checkbox", 3, "checked", "change"], [4, "ngFor", "ngForOf"], [1, "text-danger"], [4, "ngIf"]],
      template: function SubLoadingComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](1, "h4", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](2, "Parcel Loading Offline");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](3, "div", 1)(4, "div", 2)(5, "form", 3)(6, "div", 4)(7, "div", 5)(8, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](9, "From Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](10, "input", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](11, "div", 5)(12, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](13, "From City");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](14, "select", 8, 9)(16, "option", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](17, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](18, SubLoadingComponent_option_18_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](19, "div", 5)(20, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](21, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](22, "select", 12, 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("change", function SubLoadingComponent_Template_select_change_22_listener($event) {
            return ctx.onToCityChange($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](24, SubLoadingComponent_option_24_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipe"](25, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](26, "div", 14)(27, "div", 15)(28, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](29, "To Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](30, "input", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](31, "div", 15)(32, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](33, "From Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](34, "select", 17, 18)(36, "option", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](37, "Select Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](38, SubLoadingComponent_option_38_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](39, "div", 19)(40, "button", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SubLoadingComponent_Template_button_click_40_listener() {
            return ctx.onLoad();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](41, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](42, "img", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SubLoadingComponent_Template_img_click_42_listener() {
            return ctx.openScanner();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](43, "div", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](44, SubLoadingComponent_i_44_Template, 1, 0, "i", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](45, SubLoadingComponent_i_45_Template, 1, 0, "i", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](46, SubLoadingComponent_div_46_Template, 5, 2, "div", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](47, SubLoadingComponent_div_47_Template, 32, 2, "div", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](48, "form", 3)(49, "div", 27)(50, "div", 28)(51, "div", 29)(52, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](53, "Vehicle Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](54, "select", 30, 31)(56, "option", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](57, "Select Vehicle Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](58, SubLoadingComponent_option_58_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](59, SubLoadingComponent_div_59_Template, 2, 0, "div", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](60, "div", 29)(61, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](62, "Driver name");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](63, "input", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](64, SubLoadingComponent_div_64_Template, 3, 2, "div", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](65, "div", 29)(66, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](67, "Driver Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](68, "input", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtemplate"](69, SubLoadingComponent_div_69_Template, 3, 2, "div", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementStart"](70, "div", 36)(71, "button", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵlistener"]("click", function SubLoadingComponent_Template_button_click_71_listener() {
            return ctx.ParcelLoad();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵtext"](72, "Save");
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelementEnd"]()()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵelement"](73, "app-sub-loadingreport", 38);
        }
        if (rf & 2) {
          let tmp_12_0;
          let tmp_13_0;
          let tmp_14_0;
          let tmp_15_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.originCityChoices);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("routeOrigin", ctx.form.get("fromCity"))("routeCitySelection", ctx.form.get("toCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵpipeBind2"](25, 17, ctx.cities, ctx.form.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](14);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.data);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.data);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.showScanner);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ctx.data);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("formGroup", ctx.form1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngForOf", ctx.vehicle);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ((tmp_12_0 = ctx.form1.get("vehicalNumber")) == null ? null : tmp_12_0.touched) && ((tmp_12_0 = ctx.form1.get("vehicalNumber")) == null ? null : tmp_12_0.hasError("required")));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ((tmp_13_0 = ctx.form1.get("driverName")) == null ? null : tmp_13_0.touched) && ((tmp_13_0 = ctx.form1.get("driverName")) == null ? null : tmp_13_0.invalid));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("ngIf", ((tmp_14_0 = ctx.form1.get("driverNo")) == null ? null : tmp_14_0.touched) && ((tmp_14_0 = ctx.form1.get("driverNo")) == null ? null : tmp_14_0.invalid));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("disabled", ctx.isSavingParcel || !((tmp_15_0 = ctx.form1.get("grnNo")) == null ? null : tmp_15_0.value == null ? null : tmp_15_0.value.length));
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵproperty"]("embedded", true);
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_1__.OtherRouteCitiesPipe, _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_4__.DomesticPhoneDirective, _angular_common__WEBPACK_IMPORTED_MODULE_12__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_12__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_12__.DatePipe, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_9__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_9__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_9__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_10__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_3__.HeaderComponent, _sub_loadingreport_sub_loadingreport_component__WEBPACK_IMPORTED_MODULE_5__.SubLoadingreportComponent, primeng_ripple__WEBPACK_IMPORTED_MODULE_13__.RippleModule, primeng_ripple__WEBPACK_IMPORTED_MODULE_13__.Ripple, _zxing_ngx_scanner__WEBPACK_IMPORTED_MODULE_14__.ZXingScannerModule, _zxing_ngx_scanner__WEBPACK_IMPORTED_MODULE_14__.ZXingScannerComponent],
      styles: [".custom-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  border-bottom: 1px solid #ccc;\n}\n\n  .ss-main .ss-multi-selected .ss-values .ss-value {\n  background-color: #034F92 !important;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  color: #3C3C3C;\n  font-size: 15.17px;\n  font-family: Poppins;\n  font-weight: 500;\n  word-wrap: break-word;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n\n\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important; \n\n  color: white !important;\n}\n\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #2B478B !important; \n\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   .highlight-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #354F9E !important; \n\n  font-weight: bold;\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  color: black;\n}\n\n\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\ntd[_ngcontent-%COMP%] {\n  background: #8FA0C4;\n  color: white;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  background: #143374;\n  color: white;\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n  text-align: center;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(odd) {\n  background-color: #2B478B !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #3C5898 !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  background-color: #B0C4DE !important;\n  border: none;\n  color: black;\n  text-align: center;\n}\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\n.done[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n}\n\n.form-control[_ngcontent-%COMP%], .btn[_ngcontent-%COMP%] {\n  border-radius: 5px;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 15px;\n  }\n  .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  border-color: #143374 !important;\n}\n\n.select2-container[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  height: 34px !important;\n}\n\n.select2-container--default[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  border: 1px solid #ccc !important;\n  border-radius: 0px !important;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvY29tcG9uZW50cy9fbG9hZGluZy1yZXBvcnQuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy9hcHAvU3ViQWRtaW4vc3ViLWxvYWRpbmcvc3ViLWxvYWRpbmcuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxhQUFBO0VBQ0EsNkJBQUE7QUNDSjs7QURJQTtFQUNFLG9DQUFBO0FDREY7O0FEV0E7RUFDRSxjQUFBO0VBQ0Ysa0JBQUE7RUFDQSxvQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7QUNSQTs7QURhQTtFQUNFLHVCQUFBO0VBQ0EsZ0JBQUE7QUNWRjs7QURhQztFQUdDLGdCQUFBO0VBQ0EsTUFBQTtFQUNBLGFBQUE7QUNaRjs7QURnQkU7RUFDSSxXQUFBO0VBQ0EseUJBQUE7QUNiTjs7QURnQkUsNkJBQUE7QUFDQTtFQUNJLG9DQUFBLEVBQUEsY0FBQTtFQUNBLHVCQUFBO0FDYk47O0FEZ0JFO0VBQ0ksYUFBQTtFQUNBLGtCQUFBO0VBQ0Esc0JBQUE7QUNiTjs7QURnQkUsc0JBQUE7QUFDQTtFQUNJLG9DQUFBLEVBQUEsMEJBQUE7RUFDQSxZQUFBO0FDYk47O0FEZ0JFO0VBQ0ksYUFBQTtFQUNBLGtCQUFBO0VBQ0Esc0JBQUE7QUNiTjs7QURnQkU7RUFDSSxvQ0FBQSxFQUFBLDRCQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0FDYk47O0FEZ0JFO0VBRUksc0JBQUE7RUFDQSxZQUFBO0FDZE47O0FEaUJFLGtCQUFBO0FBQ0E7RUFDSSxxQkFBQTtBQ2ROOztBRHFCRTtFQUNJLG1CQUFBO0VBQ0EsWUFBQTtBQ2xCTjs7QURvQkk7RUFDRSx1QkFBQTtFQUNBLGdCQUFBO0FDakJOOztBRG9CSztFQUNDLG1CQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0VBQ0EsTUFBQTtFQUNBLGFBQUE7QUNqQk47O0FEdUJJO0VBQ0Usb0NBQUE7RUFDQSx1QkFBQTtFQUNBLGtCQUFBO0FDcEJOOztBRHdCRTtFQUNJLG9DQUFBO0FDckJOOztBRHVCRTtFQUNJLG9DQUFBO0FDcEJOOztBRHNCRTtFQUNJLFlBQUE7QUNuQk47O0FEcUJFO0VBQ0ksb0NBQUE7RUFDQSxZQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0FDbEJOOztBRG9CRTtFQUNJLHFCQUFBO0FDakJOOztBRG9CRTtFQUNJLG9DQUFBO0VBQ0EsdUJBQUE7QUNqQk47O0FEc0JBO0VBQ0Usa0JBQUE7QUNuQkY7O0FEcUJBO0VBQ0U7SUFDSSxlQUFBO0lBQ0EsYUFBQTtFQ2xCSjtFRG9CQTtJQUNJLFdBQUE7RUNsQko7QUFDRjtBRHFCQTtFQUNFLG9DQUFBO0VBQ0EsZ0NBQUE7QUNuQkY7O0FEdUJBO0VBQ0UsdUJBQUE7QUNwQkY7O0FEc0JBO0VBQ08saUNBQUE7RUFDSiw2QkFBQTtBQ25CSCIsInNvdXJjZXNDb250ZW50IjpbIi5jdXN0b20tcm93IHRkIHtcclxuICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2NjYztcclxuICB9XHJcbiAgXHJcblxyXG5cclxuOjpuZy1kZWVwIC5zcy1tYWluIC5zcy1tdWx0aS1zZWxlY3RlZCAuc3MtdmFsdWVzIC5zcy12YWx1ZSB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzAzNEY5MiAhaW1wb3J0YW50O1xyXG59XHJcblxyXG5cclxuXHJcbi8vIC5mb3JtLWxhYmVsOjphZnRlciB7XHJcbi8vICAgY29udGVudDogXCIgKlwiOyBcclxuLy8gICBjb2xvcjogcmVkO1xyXG4vLyAgIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG4vLyB9XHJcbi5mb3JtLWxhYmVse1xyXG4gIGNvbG9yOiAjM0MzQzNDO1xyXG5mb250LXNpemU6IDE1LjE3cHg7XHJcbmZvbnQtZmFtaWx5OiBQb3BwaW5zO1xyXG5mb250LXdlaWdodDogNTAwO1xyXG53b3JkLXdyYXA6IGJyZWFrLXdvcmRcclxufVxyXG4vLyBsa2FkbmNsa2FkbmtuZFxyXG5cclxuXHJcbi5wcmltYXJ5e1xyXG4gIGJhY2tncm91bmQtY29sb3I6IGJyb3duO1xyXG4gIHBvc2l0aW9uOiBzdGlja3k7XHJcbn1cclxuXHJcbiB0aCB7XHJcbiAgLy8gYmFja2dyb3VuZDogIzE0MzM3NDtcclxuICAvLyBjb2xvcjogd2hpdGU7XHJcbiAgYm9yZGVyLXJhZGl1czogMDtcclxuICB0b3A6IDA7XHJcbiAgcGFkZGluZzogMTBweDtcclxufVxyXG5cclxuXHJcbiAgLnRhYmxlIHtcclxuICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgIGJvcmRlci1jb2xsYXBzZTogY29sbGFwc2U7XHJcbiAgfVxyXG5cclxuICAvKiBUYWJsZSBIZWFkZXIgKERhcmsgQmx1ZSkgKi9cclxuICAudGFibGUgdGhlYWQgdHIge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7IC8qIERhcmsgQmx1ZSAqL1xyXG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICB9XHJcblxyXG4gIC50YWJsZSB0aCB7XHJcbiAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcclxuICB9XHJcblxyXG4gIC8qIE5vcm1hbCBUYWJsZSBSb3dzICovXHJcbiAgLnRhYmxlIHRib2R5IHRyIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50OyAvKiBTbGlnaHRseSBsaWdodGVyIGJsdWUgKi9cclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gIH1cclxuXHJcbiAgLnRhYmxlIHRib2R5IHRkIHtcclxuICAgICAgcGFkZGluZzogMTBweDtcclxuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xyXG4gIH1cclxuXHJcbiAgLnRhYmxlIHRib2R5IC5oaWdobGlnaHQtcm93IHRkIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzM1NEY5RSAhaW1wb3J0YW50OyAvKiBEaWZmZXJlbnQgc2hhZGUgb2YgYmx1ZSAqL1xyXG4gICAgICBmb250LXdlaWdodDogYm9sZDtcclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gIH1cclxuXHJcbiAgLnRhYmxlIHRib2R5IGlucHV0LmZvcm0tY29udHJvbCB7XHJcbiAgICAgIC8vIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDsgXHJcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgICAgIGNvbG9yOiBibGFjaztcclxuICB9XHJcblxyXG4gIC8qIERlbGV0ZSBCdXR0b24gKi9cclxuICAudGV4dC1kYW5nZXIge1xyXG4gICAgICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG5cclxuXHJcblxyXG5cclxuXHJcbiAgdGR7XHJcbiAgICAgIGJhY2tncm91bmQ6ICM4RkEwQzQ7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIH1cclxuICAgIC5wcmltYXJ5e1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcclxuICAgICAgcG9zaXRpb246IHN0aWNreTtcclxuICAgIH1cclxuICBcclxuICAgICB0aCB7XHJcbiAgICAgIGJhY2tncm91bmQ6ICMxNDMzNzQ7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMDtcclxuICAgICAgdG9wOiAwO1xyXG4gICAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgfVxyXG4gIFxyXG4gIFxyXG4gICAgIFxyXG4gIFxyXG4gICAgLnRhYmxlIHRoZWFkIHRyIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xyXG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIH1cclxuICBcclxuICBcclxuICAudGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKG9kZCkge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIC50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQoZXZlbikge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIC50YWJsZSB0Ym9keSB0ZCB7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICB9XHJcbiAgLnRhYmxlIGlucHV0LmZvcm0tY29udHJvbCB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcclxuICAgICAgYm9yZGVyOiBub25lO1xyXG4gICAgICBjb2xvcjogYmxhY2s7XHJcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICB9XHJcbiAgLnRleHQtZGFuZ2VyIHtcclxuICAgICAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xyXG4gIH1cclxuICBcclxuICAuZG9uZSB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxuICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XHJcbiAgXHJcbn1cclxuXHJcblxyXG4uZm9ybS1jb250cm9sLCAuYnRuIHtcclxuICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbn1cclxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgLmNvbnRhaW5lciB7XHJcbiAgICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgICAgcGFkZGluZzogMTVweDtcclxuICB9XHJcbiAgLmJ0biB7XHJcbiAgICAgIHdpZHRoOiAxMDAlO1xyXG4gIH1cclxufVxyXG5cclxuLmJ0bi1wcmltYXJ5IHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbiAgYm9yZGVyLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcblxyXG4uc2VsZWN0Mi1jb250YWluZXIgLnNlbGVjdDItc2VsZWN0aW9uLS1zaW5nbGV7XHJcbiAgaGVpZ2h0OjM0cHggIWltcG9ydGFudDtcclxufVxyXG4uc2VsZWN0Mi1jb250YWluZXItLWRlZmF1bHQgLnNlbGVjdDItc2VsZWN0aW9uLS1zaW5nbGV7XHJcbiAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjICFpbXBvcnRhbnQ7IFxyXG4gICBib3JkZXItcmFkaXVzOiAwcHggIWltcG9ydGFudDsgXHJcbn1cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG4iLCIuY3VzdG9tLXJvdyB0ZCB7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjY2NjO1xufVxuXG46Om5nLWRlZXAgLnNzLW1haW4gLnNzLW11bHRpLXNlbGVjdGVkIC5zcy12YWx1ZXMgLnNzLXZhbHVlIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzAzNEY5MiAhaW1wb3J0YW50O1xufVxuXG4uZm9ybS1sYWJlbCB7XG4gIGNvbG9yOiAjM0MzQzNDO1xuICBmb250LXNpemU6IDE1LjE3cHg7XG4gIGZvbnQtZmFtaWx5OiBQb3BwaW5zO1xuICBmb250LXdlaWdodDogNTAwO1xuICB3b3JkLXdyYXA6IGJyZWFrLXdvcmQ7XG59XG5cbi5wcmltYXJ5IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogYnJvd247XG4gIHBvc2l0aW9uOiBzdGlja3k7XG59XG5cbnRoIHtcbiAgYm9yZGVyLXJhZGl1czogMDtcbiAgdG9wOiAwO1xuICBwYWRkaW5nOiAxMHB4O1xufVxuXG4udGFibGUge1xuICB3aWR0aDogMTAwJTtcbiAgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTtcbn1cblxuLyogVGFibGUgSGVhZGVyIChEYXJrIEJsdWUpICovXG4udGFibGUgdGhlYWQgdHIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7IC8qIERhcmsgQmx1ZSAqL1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbn1cblxuLnRhYmxlIHRoIHtcbiAgcGFkZGluZzogMTBweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xufVxuXG4vKiBOb3JtYWwgVGFibGUgUm93cyAqL1xuLnRhYmxlIHRib2R5IHRyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50OyAvKiBTbGlnaHRseSBsaWdodGVyIGJsdWUgKi9cbiAgY29sb3I6IHdoaXRlO1xufVxuXG4udGFibGUgdGJvZHkgdGQge1xuICBwYWRkaW5nOiAxMHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG59XG5cbi50YWJsZSB0Ym9keSAuaGlnaGxpZ2h0LXJvdyB0ZCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzNTRGOUUgIWltcG9ydGFudDsgLyogRGlmZmVyZW50IHNoYWRlIG9mIGJsdWUgKi9cbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnRhYmxlIHRib2R5IGlucHV0LmZvcm0tY29udHJvbCB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG4gIGNvbG9yOiBibGFjaztcbn1cblxuLyogRGVsZXRlIEJ1dHRvbiAqL1xuLnRleHQtZGFuZ2VyIHtcbiAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xufVxuXG50ZCB7XG4gIGJhY2tncm91bmQ6ICM4RkEwQzQ7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnByaW1hcnkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcbiAgcG9zaXRpb246IHN0aWNreTtcbn1cblxudGgge1xuICBiYWNrZ3JvdW5kOiAjMTQzMzc0O1xuICBjb2xvcjogd2hpdGU7XG4gIGJvcmRlci1yYWRpdXM6IDA7XG4gIHRvcDogMDtcbiAgcGFkZGluZzogMTBweDtcbn1cblxuLnRhYmxlIHRoZWFkIHRyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4udGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKG9kZCkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQoZXZlbikge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0Ym9keSB0ZCB7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnRhYmxlIGlucHV0LmZvcm0tY29udHJvbCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcbiAgYm9yZGVyOiBub25lO1xuICBjb2xvcjogYmxhY2s7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLnRleHQtZGFuZ2VyIHtcbiAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xufVxuXG4uZG9uZSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcbiAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG59XG5cbi5mb3JtLWNvbnRyb2wsIC5idG4ge1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG59XG5cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuY29udGFpbmVyIHtcbiAgICBtYXgtd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogMTVweDtcbiAgfVxuICAuYnRuIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgfVxufVxuLmJ0bi1wcmltYXJ5IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBib3JkZXItY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcbn1cblxuLnNlbGVjdDItY29udGFpbmVyIC5zZWxlY3QyLXNlbGVjdGlvbi0tc2luZ2xlIHtcbiAgaGVpZ2h0OiAzNHB4ICFpbXBvcnRhbnQ7XG59XG5cbi5zZWxlY3QyLWNvbnRhaW5lci0tZGVmYXVsdCAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZSB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2MgIWltcG9ydGFudDtcbiAgYm9yZGVyLXJhZGl1czogMHB4ICFpbXBvcnRhbnQ7XG59Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 66124:
/*!***************************************************************************!*\
  !*** ./src/app/SubAdmin/sub-loadingreport/sub-loadingreport.component.ts ***!
  \***************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SubLoadingreportComponent: () => (/* binding */ SubLoadingreportComponent)
/* harmony export */ });
/* harmony import */ var src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../shared/route-cities.module */ 36805);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../USER/header/header.component */ 36986);
/* harmony import */ var _USER_footer_footer_component__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../USER/footer/footer.component */ 74174);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);












const _c0 = ["selectElem"];
const _c1 = ["demoSelect"];
const _c2 = ["pickupbranch"];
function SubLoadingreportComponent_app_header_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "app-header");
  }
}
function SubLoadingreportComponent_option_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", city_r7.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", city_r7.cityName, " ");
  }
}
function SubLoadingreportComponent_option_25_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row4_r8 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row4_r8.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row4_r8.name, " ");
  }
}
function SubLoadingreportComponent_option_35_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r9 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", city_r9.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](city_r9.cityName);
  }
}
const _c3 = function () {
  return [];
};
class SubLoadingreportComponent {
  constructor(api, fb) {
    this.api = api;
    this.fb = fb;
    this.embedded = false;
    this.pdata = [];
    this.data1 = [];
    this.form1 = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      fromCity: [''],
      toCity: this.fb.array([]),
      fromBranch: [''],
      dropBranch: ['']
    });
  }
  ngOnInit() {
    this.getCities();
    this.api.GetBranch().subscribe(res => {
      this.branchdata = res;
    });
  }
  getTodayDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }
  ngAfterViewInit() {
    new SlimSelect({
      select: this.demoSelect.nativeElement
    });
    setTimeout(() => {
      $(this.selectElem.nativeElement).select2();
      $(this.selectElem.nativeElement).on('select2:select', event => {
        const selectedCity = event.params.data.id;
        this.form1.patchValue({
          fromCity: selectedCity
        });
        this.onFromcitySelect({
          target: {
            value: selectedCity
          }
        });
      });
      $(this.pickupbranch.nativeElement).select2();
      $(this.pickupbranch.nativeElement).val('all').trigger('change');
      $(this.pickupbranch.nativeElement).on('select2:select', event => {
        const selectedBranch = event.params.data.id;
        this.form1.patchValue({
          fromBranch: selectedBranch
        });
      });
    }, 0);
  }
  getCities() {
    this.api.GetCities().subscribe({
      next: response => {
        this.cities = response;
        this.getProfileData();
      },
      error: error => {
        console.error('Error fetching cities:', error);
        alert('Failed to fetch cities data.');
      }
    });
  }
  get toCityArray() {
    return this.form1.get('toCity');
  }
  onFromcitySelect(event) {
    const cityName = event.target.value;
    if (cityName) {
      this.api.GetBranchbyCity(cityName).subscribe(res => {
        // Ensure pdata is always an array
        if (Array.isArray(res)) {
          this.pdata = res;
        } else if (res && Array.isArray(res.data)) {
          this.pdata = res.data;
        } else if (res && typeof res === 'object') {
          this.pdata = Object.values(res);
        } else {
          this.pdata = [];
          console.error('Unexpected branch data format', res);
        }
      }, error => {
        console.error('Error fetching branches:', error);
        this.pdata = [];
      });
    } else {
      this.pdata = [];
    }
  }
  onToCityChange(event) {
    const selectedOptions = Array.from(event.target.selectedOptions).map(option => option.value);
    const toCityArray = this.form1.get('toCity');
    toCityArray.clear();
    selectedOptions.forEach(city => toCityArray.push(new _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControl(city)));
  }
  ParcelLoad() {
    const payload = {
      fromDate: this.form1.value.fromDate,
      toDate: this.form1.value.toDate,
      fromCity: this.form1.value.fromCity,
      toCity: this.form1.value.toCity,
      fromBranch: this.form1.value.fromBranch,
      dropBranch: this.form1.value.dropBranch
    };
    this.api.ParcelOfflineReport(payload).subscribe({
      next: response => {
        const finalData8 = {
          ...response,
          fromDate: this.form1.value.fromDate,
          toDate: this.form1.value.toDate
        };
        // Save to localStorage
        localStorage.setItem('parcelReportData', JSON.stringify(finalData8));
        // Open new tab
        window.open('/parcelloading-offlinereport', '_blank');
      },
      error: error => {
        console.error('Parcel loading failed:', error);
        this.data1 = [];
      }
    });
  }
  getProfileData() {
    this.api.GetProfileData().subscribe(res => {
      this.fromCityValue = res.branchId.city; // Example: Hyderabad
      // Filter only one matching city
      this.filteredCityList = this.cities.filter(city => city.cityName?.trim().toLowerCase() === this.fromCityValue?.trim().toLowerCase());
      // Patch form
      this.form1.patchValue({
        fromCity: this.fromCityValue
      });
      // Call FromCity logic
      this.onFromcitySelect({
        target: {
          value: this.fromCityValue
        }
      });
      // Re-initialize Select2 and disable
      setTimeout(() => {
        const select2Ref = $(this.selectElem.nativeElement);
        select2Ref.select2('destroy');
        select2Ref.select2();
        select2Ref.val(this.fromCityValue).trigger('change.select2');
        select2Ref.prop('disabled', true); // Disable select
      }, 0);
    });
  }
  static {
    this.ɵfac = function SubLoadingreportComponent_Factory(t) {
      return new (t || SubLoadingreportComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: SubLoadingreportComponent,
      selectors: [["app-sub-loadingreport"]],
      viewQuery: function SubLoadingreportComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c1, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c2, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.selectElem = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.demoSelect = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.pickupbranch = _t.first);
        }
      },
      inputs: {
        embedded: "embedded"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵStandaloneFeature"]],
      decls: 42,
      vars: 12,
      consts: [[4, "ngIf"], [1, "text-center", "mb-4", "pt-5", 2, "color", "#3C3C3C", "font-size", "20px", "font-family", "Poppins", "font-weight", "500", "text-decoration", "underline"], [1, "container", "mb-5", "pt-5", "pb-5", 2, "border", "1px solid #7C7C7C"], [3, "formGroup"], [1, "row", "g-3"], [1, "col-md-4", "col-sm-12"], [1, "form-label"], ["type", "date", "formControlName", "fromDate", 1, "form-control", "form-control-sm"], ["formControlName", "fromCity", 1, "form-control", "select2"], ["selectElem", ""], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "fromBranch", 1, "form-select", "form-select-sm"], ["pickupbranch", ""], ["value", "all", "selected", ""], ["type", "date", "formControlName", "toDate", 1, "form-control", "form-control-sm"], ["multiple", "", 1, "form-control", 3, "routeOrigin", "routeCitySelection", "change"], ["demoSelect", ""], [1, "col-md-4", "col-sm-12", "mt-4"], [1, "d-flex", "justify-content-start", "pt-4"], ["type", "button", 1, "btn", "btn-success", "btn-sm", 2, "width", "10rem", 3, "click"], [3, "value"]],
      template: function SubLoadingreportComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](0, SubLoadingreportComponent_app_header_0_Template, 1, 0, "app-header", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "h4", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](2, " Parcel Loading Offline Report\n");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](3, "div", 2)(4, "form", 3)(5, "div", 4)(6, "div", 5)(7, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](8, "From booking date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](9, "input", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](10, "div", 5)(11, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12, "From City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](13, "select", 8, 9)(15, "option", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](16, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](17, SubLoadingreportComponent_option_17_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "div", 5)(19, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](20, "Book Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](21, "select", 12, 13)(23, "option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](24, "Select All");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](25, SubLoadingreportComponent_option_25_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](26, "div", 5)(27, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](28, "To booking date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](29, "input", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](30, "div", 5)(31, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](32, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](33, "select", 16, 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("change", function SubLoadingreportComponent_Template_select_change_33_listener($event) {
            return ctx.onToCityChange($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](35, SubLoadingreportComponent_option_35_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](36, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](37, "div", 18)(38, "div", 19)(39, "button", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function SubLoadingreportComponent_Template_button_click_39_listener() {
            return ctx.ParcelLoad();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](40, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](41, "app-footer");
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", !ctx.embedded);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](13);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.filteredCityList);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.pdata || _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction0"](10, _c3));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routeOrigin", ctx.form1.get("fromCity"))("routeCitySelection", ctx.form1.get("toCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](36, 7, ctx.cities || _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction0"](11, _c3), ctx.form1.value.fromCity));
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.OtherRouteCitiesPipe, _angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent, _USER_footer_footer_component__WEBPACK_IMPORTED_MODULE_2__.FooterComponent],
      styles: [".custom-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  border-bottom: 1px solid #ccc;\n}\n\n  .ss-main .ss-multi-selected .ss-values .ss-value {\n  background-color: #034F92 !important;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  color: #3C3C3C;\n  font-size: 15.17px;\n  font-family: Poppins;\n  font-weight: 500;\n  word-wrap: break-word;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n\n\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important; \n\n  color: white !important;\n}\n\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #2B478B !important; \n\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   .highlight-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #354F9E !important; \n\n  font-weight: bold;\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  color: black;\n}\n\n\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\ntd[_ngcontent-%COMP%] {\n  background: #8FA0C4;\n  color: white;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  background: #143374;\n  color: white;\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n  text-align: center;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(odd) {\n  background-color: #2B478B !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #3C5898 !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  background-color: #B0C4DE !important;\n  border: none;\n  color: black;\n  text-align: center;\n}\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\n.done[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n}\n\n.form-control[_ngcontent-%COMP%], .btn[_ngcontent-%COMP%] {\n  border-radius: 5px;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 15px;\n  }\n  .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  border-color: #143374 !important;\n}\n\n.select2-container[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  height: 34px !important;\n}\n\n.select2-container--default[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  border: 1px solid #ccc !important;\n  border-radius: 0px !important;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvY29tcG9uZW50cy9fbG9hZGluZy1yZXBvcnQuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy9hcHAvU3ViQWRtaW4vc3ViLWxvYWRpbmdyZXBvcnQvc3ViLWxvYWRpbmdyZXBvcnQuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSxhQUFBO0VBQ0EsNkJBQUE7QUNDSjs7QURJQTtFQUNFLG9DQUFBO0FDREY7O0FEV0E7RUFDRSxjQUFBO0VBQ0Ysa0JBQUE7RUFDQSxvQkFBQTtFQUNBLGdCQUFBO0VBQ0EscUJBQUE7QUNSQTs7QURhQTtFQUNFLHVCQUFBO0VBQ0EsZ0JBQUE7QUNWRjs7QURhQztFQUdDLGdCQUFBO0VBQ0EsTUFBQTtFQUNBLGFBQUE7QUNaRjs7QURnQkU7RUFDSSxXQUFBO0VBQ0EseUJBQUE7QUNiTjs7QURnQkUsNkJBQUE7QUFDQTtFQUNJLG9DQUFBLEVBQUEsY0FBQTtFQUNBLHVCQUFBO0FDYk47O0FEZ0JFO0VBQ0ksYUFBQTtFQUNBLGtCQUFBO0VBQ0Esc0JBQUE7QUNiTjs7QURnQkUsc0JBQUE7QUFDQTtFQUNJLG9DQUFBLEVBQUEsMEJBQUE7RUFDQSxZQUFBO0FDYk47O0FEZ0JFO0VBQ0ksYUFBQTtFQUNBLGtCQUFBO0VBQ0Esc0JBQUE7QUNiTjs7QURnQkU7RUFDSSxvQ0FBQSxFQUFBLDRCQUFBO0VBQ0EsaUJBQUE7RUFDQSxZQUFBO0FDYk47O0FEZ0JFO0VBRUksc0JBQUE7RUFDQSxZQUFBO0FDZE47O0FEaUJFLGtCQUFBO0FBQ0E7RUFDSSxxQkFBQTtBQ2ROOztBRHFCRTtFQUNJLG1CQUFBO0VBQ0EsWUFBQTtBQ2xCTjs7QURvQkk7RUFDRSx1QkFBQTtFQUNBLGdCQUFBO0FDakJOOztBRG9CSztFQUNDLG1CQUFBO0VBQ0EsWUFBQTtFQUNBLGdCQUFBO0VBQ0EsTUFBQTtFQUNBLGFBQUE7QUNqQk47O0FEdUJJO0VBQ0Usb0NBQUE7RUFDQSx1QkFBQTtFQUNBLGtCQUFBO0FDcEJOOztBRHdCRTtFQUNJLG9DQUFBO0FDckJOOztBRHVCRTtFQUNJLG9DQUFBO0FDcEJOOztBRHNCRTtFQUNJLFlBQUE7QUNuQk47O0FEcUJFO0VBQ0ksb0NBQUE7RUFDQSxZQUFBO0VBQ0EsWUFBQTtFQUNBLGtCQUFBO0FDbEJOOztBRG9CRTtFQUNJLHFCQUFBO0FDakJOOztBRG9CRTtFQUNJLG9DQUFBO0VBQ0EsdUJBQUE7QUNqQk47O0FEc0JBO0VBQ0Usa0JBQUE7QUNuQkY7O0FEcUJBO0VBQ0U7SUFDSSxlQUFBO0lBQ0EsYUFBQTtFQ2xCSjtFRG9CQTtJQUNJLFdBQUE7RUNsQko7QUFDRjtBRHFCQTtFQUNFLG9DQUFBO0VBQ0EsZ0NBQUE7QUNuQkY7O0FEdUJBO0VBQ0UsdUJBQUE7QUNwQkY7O0FEc0JBO0VBQ08saUNBQUE7RUFDSiw2QkFBQTtBQ25CSCIsInNvdXJjZXNDb250ZW50IjpbIi5jdXN0b20tcm93IHRkIHtcclxuICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICBib3JkZXItYm90dG9tOiAxcHggc29saWQgI2NjYztcclxuICB9XHJcbiAgXHJcblxyXG5cclxuOjpuZy1kZWVwIC5zcy1tYWluIC5zcy1tdWx0aS1zZWxlY3RlZCAuc3MtdmFsdWVzIC5zcy12YWx1ZSB7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogIzAzNEY5MiAhaW1wb3J0YW50O1xyXG59XHJcblxyXG5cclxuXHJcbi8vIC5mb3JtLWxhYmVsOjphZnRlciB7XHJcbi8vICAgY29udGVudDogXCIgKlwiOyBcclxuLy8gICBjb2xvcjogcmVkO1xyXG4vLyAgIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG4vLyB9XHJcbi5mb3JtLWxhYmVse1xyXG4gIGNvbG9yOiAjM0MzQzNDO1xyXG5mb250LXNpemU6IDE1LjE3cHg7XHJcbmZvbnQtZmFtaWx5OiBQb3BwaW5zO1xyXG5mb250LXdlaWdodDogNTAwO1xyXG53b3JkLXdyYXA6IGJyZWFrLXdvcmRcclxufVxyXG4vLyBsa2FkbmNsa2FkbmtuZFxyXG5cclxuXHJcbi5wcmltYXJ5e1xyXG4gIGJhY2tncm91bmQtY29sb3I6IGJyb3duO1xyXG4gIHBvc2l0aW9uOiBzdGlja3k7XHJcbn1cclxuXHJcbiB0aCB7XHJcbiAgLy8gYmFja2dyb3VuZDogIzE0MzM3NDtcclxuICAvLyBjb2xvcjogd2hpdGU7XHJcbiAgYm9yZGVyLXJhZGl1czogMDtcclxuICB0b3A6IDA7XHJcbiAgcGFkZGluZzogMTBweDtcclxufVxyXG5cclxuXHJcbiAgLnRhYmxlIHtcclxuICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgICAgIGJvcmRlci1jb2xsYXBzZTogY29sbGFwc2U7XHJcbiAgfVxyXG5cclxuICAvKiBUYWJsZSBIZWFkZXIgKERhcmsgQmx1ZSkgKi9cclxuICAudGFibGUgdGhlYWQgdHIge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7IC8qIERhcmsgQmx1ZSAqL1xyXG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICB9XHJcblxyXG4gIC50YWJsZSB0aCB7XHJcbiAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICAgICAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcclxuICB9XHJcblxyXG4gIC8qIE5vcm1hbCBUYWJsZSBSb3dzICovXHJcbiAgLnRhYmxlIHRib2R5IHRyIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50OyAvKiBTbGlnaHRseSBsaWdodGVyIGJsdWUgKi9cclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gIH1cclxuXHJcbiAgLnRhYmxlIHRib2R5IHRkIHtcclxuICAgICAgcGFkZGluZzogMTBweDtcclxuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xyXG4gIH1cclxuXHJcbiAgLnRhYmxlIHRib2R5IC5oaWdobGlnaHQtcm93IHRkIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzM1NEY5RSAhaW1wb3J0YW50OyAvKiBEaWZmZXJlbnQgc2hhZGUgb2YgYmx1ZSAqL1xyXG4gICAgICBmb250LXdlaWdodDogYm9sZDtcclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gIH1cclxuXHJcbiAgLnRhYmxlIHRib2R5IGlucHV0LmZvcm0tY29udHJvbCB7XHJcbiAgICAgIC8vIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDsgXHJcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgICAgIGNvbG9yOiBibGFjaztcclxuICB9XHJcblxyXG4gIC8qIERlbGV0ZSBCdXR0b24gKi9cclxuICAudGV4dC1kYW5nZXIge1xyXG4gICAgICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG5cclxuXHJcblxyXG5cclxuXHJcbiAgdGR7XHJcbiAgICAgIGJhY2tncm91bmQ6ICM4RkEwQzQ7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgIH1cclxuICAgIC5wcmltYXJ5e1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcclxuICAgICAgcG9zaXRpb246IHN0aWNreTtcclxuICAgIH1cclxuICBcclxuICAgICB0aCB7XHJcbiAgICAgIGJhY2tncm91bmQ6ICMxNDMzNzQ7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICAgICAgYm9yZGVyLXJhZGl1czogMDtcclxuICAgICAgdG9wOiAwO1xyXG4gICAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgfVxyXG4gIFxyXG4gIFxyXG4gICAgIFxyXG4gIFxyXG4gICAgLnRhYmxlIHRoZWFkIHRyIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xyXG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIH1cclxuICBcclxuICBcclxuICAudGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKG9kZCkge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIC50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQoZXZlbikge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIC50YWJsZSB0Ym9keSB0ZCB7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZTtcclxuICB9XHJcbiAgLnRhYmxlIGlucHV0LmZvcm0tY29udHJvbCB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcclxuICAgICAgYm9yZGVyOiBub25lO1xyXG4gICAgICBjb2xvcjogYmxhY2s7XHJcbiAgICAgIHRleHQtYWxpZ246IGNlbnRlcjtcclxuICB9XHJcbiAgLnRleHQtZGFuZ2VyIHtcclxuICAgICAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xyXG4gIH1cclxuICBcclxuICAuZG9uZSB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxuICAgICAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XHJcbiAgXHJcbn1cclxuXHJcblxyXG4uZm9ybS1jb250cm9sLCAuYnRuIHtcclxuICBib3JkZXItcmFkaXVzOiA1cHg7XHJcbn1cclxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XHJcbiAgLmNvbnRhaW5lciB7XHJcbiAgICAgIG1heC13aWR0aDogMTAwJTtcclxuICAgICAgcGFkZGluZzogMTVweDtcclxuICB9XHJcbiAgLmJ0biB7XHJcbiAgICAgIHdpZHRoOiAxMDAlO1xyXG4gIH1cclxufVxyXG5cclxuLmJ0bi1wcmltYXJ5IHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbiAgYm9yZGVyLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcblxyXG4uc2VsZWN0Mi1jb250YWluZXIgLnNlbGVjdDItc2VsZWN0aW9uLS1zaW5nbGV7XHJcbiAgaGVpZ2h0OjM0cHggIWltcG9ydGFudDtcclxufVxyXG4uc2VsZWN0Mi1jb250YWluZXItLWRlZmF1bHQgLnNlbGVjdDItc2VsZWN0aW9uLS1zaW5nbGV7XHJcbiAgICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjICFpbXBvcnRhbnQ7IFxyXG4gICBib3JkZXItcmFkaXVzOiAwcHggIWltcG9ydGFudDsgXHJcbn1cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG4iLCIuY3VzdG9tLXJvdyB0ZCB7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjY2NjO1xufVxuXG46Om5nLWRlZXAgLnNzLW1haW4gLnNzLW11bHRpLXNlbGVjdGVkIC5zcy12YWx1ZXMgLnNzLXZhbHVlIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzAzNEY5MiAhaW1wb3J0YW50O1xufVxuXG4uZm9ybS1sYWJlbCB7XG4gIGNvbG9yOiAjM0MzQzNDO1xuICBmb250LXNpemU6IDE1LjE3cHg7XG4gIGZvbnQtZmFtaWx5OiBQb3BwaW5zO1xuICBmb250LXdlaWdodDogNTAwO1xuICB3b3JkLXdyYXA6IGJyZWFrLXdvcmQ7XG59XG5cbi5wcmltYXJ5IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogYnJvd247XG4gIHBvc2l0aW9uOiBzdGlja3k7XG59XG5cbnRoIHtcbiAgYm9yZGVyLXJhZGl1czogMDtcbiAgdG9wOiAwO1xuICBwYWRkaW5nOiAxMHB4O1xufVxuXG4udGFibGUge1xuICB3aWR0aDogMTAwJTtcbiAgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTtcbn1cblxuLyogVGFibGUgSGVhZGVyIChEYXJrIEJsdWUpICovXG4udGFibGUgdGhlYWQgdHIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7IC8qIERhcmsgQmx1ZSAqL1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbn1cblxuLnRhYmxlIHRoIHtcbiAgcGFkZGluZzogMTBweDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xuICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xufVxuXG4vKiBOb3JtYWwgVGFibGUgUm93cyAqL1xuLnRhYmxlIHRib2R5IHRyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzJCNDc4QiAhaW1wb3J0YW50OyAvKiBTbGlnaHRseSBsaWdodGVyIGJsdWUgKi9cbiAgY29sb3I6IHdoaXRlO1xufVxuXG4udGFibGUgdGJvZHkgdGQge1xuICBwYWRkaW5nOiAxMHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG59XG5cbi50YWJsZSB0Ym9keSAuaGlnaGxpZ2h0LXJvdyB0ZCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzNTRGOUUgIWltcG9ydGFudDsgLyogRGlmZmVyZW50IHNoYWRlIG9mIGJsdWUgKi9cbiAgZm9udC13ZWlnaHQ6IGJvbGQ7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnRhYmxlIHRib2R5IGlucHV0LmZvcm0tY29udHJvbCB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG4gIGNvbG9yOiBibGFjaztcbn1cblxuLyogRGVsZXRlIEJ1dHRvbiAqL1xuLnRleHQtZGFuZ2VyIHtcbiAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xufVxuXG50ZCB7XG4gIGJhY2tncm91bmQ6ICM4RkEwQzQ7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnByaW1hcnkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcbiAgcG9zaXRpb246IHN0aWNreTtcbn1cblxudGgge1xuICBiYWNrZ3JvdW5kOiAjMTQzMzc0O1xuICBjb2xvcjogd2hpdGU7XG4gIGJvcmRlci1yYWRpdXM6IDA7XG4gIHRvcDogMDtcbiAgcGFkZGluZzogMTBweDtcbn1cblxuLnRhYmxlIHRoZWFkIHRyIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4udGFibGUgdGJvZHkgdHI6bnRoLWNoaWxkKG9kZCkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQoZXZlbikge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjM0M1ODk4ICFpbXBvcnRhbnQ7XG59XG5cbi50YWJsZSB0Ym9keSB0ZCB7XG4gIGNvbG9yOiB3aGl0ZTtcbn1cblxuLnRhYmxlIGlucHV0LmZvcm0tY29udHJvbCB7XG4gIGJhY2tncm91bmQtY29sb3I6ICNCMEM0REUgIWltcG9ydGFudDtcbiAgYm9yZGVyOiBub25lO1xuICBjb2xvcjogYmxhY2s7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbn1cblxuLnRleHQtZGFuZ2VyIHtcbiAgY29sb3I6IHJlZCAhaW1wb3J0YW50O1xufVxuXG4uZG9uZSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcbiAgY29sb3I6IHdoaXRlICFpbXBvcnRhbnQ7XG59XG5cbi5mb3JtLWNvbnRyb2wsIC5idG4ge1xuICBib3JkZXItcmFkaXVzOiA1cHg7XG59XG5cbkBtZWRpYSAobWF4LXdpZHRoOiA3NjhweCkge1xuICAuY29udGFpbmVyIHtcbiAgICBtYXgtd2lkdGg6IDEwMCU7XG4gICAgcGFkZGluZzogMTVweDtcbiAgfVxuICAuYnRuIHtcbiAgICB3aWR0aDogMTAwJTtcbiAgfVxufVxuLmJ0bi1wcmltYXJ5IHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBib3JkZXItY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcbn1cblxuLnNlbGVjdDItY29udGFpbmVyIC5zZWxlY3QyLXNlbGVjdGlvbi0tc2luZ2xlIHtcbiAgaGVpZ2h0OiAzNHB4ICFpbXBvcnRhbnQ7XG59XG5cbi5zZWxlY3QyLWNvbnRhaW5lci0tZGVmYXVsdCAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZSB7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2MgIWltcG9ydGFudDtcbiAgYm9yZGVyLXJhZGl1czogMHB4ICFpbXBvcnRhbnQ7XG59Il0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 74174:
/*!*************************************************!*\
  !*** ./src/app/USER/footer/footer.component.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   FooterComponent: () => (/* binding */ FooterComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);




class FooterComponent {
  static {
    this.ɵfac = function FooterComponent_Factory(t) {
      return new (t || FooterComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: FooterComponent,
      selectors: [["app-footer"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
      decls: 0,
      vars: 0,
      template: function FooterComponent_Template(rf, ctx) {},
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_1__.CommonModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_2__.ReactiveFormsModule, _angular_router__WEBPACK_IMPORTED_MODULE_3__.RouterModule],
      styles: ["/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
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
//# sourceMappingURL=src_app_SubAdmin_sub-loading_sub-loading_component_ts.js.map