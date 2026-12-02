"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts"],{

/***/ 12655:
/*!*********************************************************************************!*\
  !*** ./src/app/Branch/Widgets/search-grn-number/search-grn-number.component.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SearchGrnNumberComponent: () => (/* binding */ SearchGrnNumberComponent)
/* harmony export */ });
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../USER/header/header.component */ 36986);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ngx-toastr */ 54285);












function SearchGrnNumberComponent_app_header_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "app-header");
  }
}
function SearchGrnNumberComponent_button_27_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "button", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function SearchGrnNumberComponent_button_27_Template_button_click_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r3.startEdit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Edit booking");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function SearchGrnNumberComponent_div_30_div_15_label_4_Template(rf, ctx) {
  if (rf & 1) {
    const _r12 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "input", 49);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SearchGrnNumberComponent_div_30_div_15_label_4_Template_input_ngModelChange_2_listener($event) {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r12);
      const field_r10 = restoredCtx.$implicit;
      const ctx_r11 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r11.editDraft[field_r10.key] = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const field_r10 = ctx.$implicit;
    const ctx_r9 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](field_r10.label);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx_r9.editDraft[field_r10.key])("name", field_r10.key)("domesticPhone", field_r10.key.endsWith("Mobile"))("phoneInputActive", field_r10.key.endsWith("Mobile"));
  }
}
function SearchGrnNumberComponent_div_30_div_15_Template(rf, ctx) {
  if (rf & 1) {
    const _r14 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 42)(1, "div", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Edit contact details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](4, SearchGrnNumberComponent_div_30_div_15_label_4_Template, 3, 5, "label", 45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "div", 46)(6, "button", 47);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function SearchGrnNumberComponent_div_30_div_15_Template_button_click_6_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r14);
      const ctx_r13 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r13.editing = false);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Cancel edit");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](8, "button", 48);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function SearchGrnNumberComponent_div_30_div_15_Template_button_click_8_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r14);
      const ctx_r15 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r15.saveEdit());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r5.editFields);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r5.saving);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r5.saving);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r5.saving ? "Saving..." : "Save booking");
  }
}
function SearchGrnNumberComponent_div_30_div_16_Template(rf, ctx) {
  if (rf & 1) {
    const _r17 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div")(1, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Delivery Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div")(4, "form", 50)(5, "div", 33)(6, "div", 51)(7, "div", 52)(8, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "Delivery Receiver Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "input", 53);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SearchGrnNumberComponent_div_30_div_16_Template_input_ngModelChange_10_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r17);
      const ctx_r16 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r16.data2[0].grnNo = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "input", 54);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SearchGrnNumberComponent_div_30_div_16_Template_input_ngModelChange_11_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r17);
      const ctx_r18 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r18.data2[0].receiverName = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "div", 51)(13, "div", 52)(14, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, "Delivery Receiver Phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "input", 55);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SearchGrnNumberComponent_div_30_div_16_Template_input_ngModelChange_16_listener($event) {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r17);
      const ctx_r19 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r19.data2[0].receiverMobile = $event);
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "div", 51)(18, "div", 56);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](19, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](21, "Freight collected now");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](22, "input", 57);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()()();
  }
  if (rf & 2) {
    const ctx_r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx_r6.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx_r6.data2[0].grnNo);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx_r6.data2[0].receiverName);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx_r6.data2[0].receiverMobile);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("readOnly", (ctx_r6.data2[0] == null ? null : ctx_r6.data2[0].bookingType) !== "toPay");
  }
}
function SearchGrnNumberComponent_div_30_div_21_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 33)(1, "div", 58)(2, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Item Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "div", 58)(6, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Item Contains");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](8, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "div", 58)(10, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "Quantity");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](12, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 58)(14, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, "Weight");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](16, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "div", 58)(18, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](19, "Unit Price");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](20, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](21, "div", 58)(22, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](23, "Total Price");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](24, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const item_r20 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", item_r20.packageType);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", item_r20.contains);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", item_r20.quantity);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", item_r20.weight);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", item_r20.unitPrice);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", item_r20.totalPrice);
  }
}
function SearchGrnNumberComponent_div_30_div_191_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 33)(1, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Cancel Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 35)(4, "div", 33)(5, "div", 38)(6, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Cancel Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](8, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "div", 38)(10, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "Cancel By User");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](12, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 38)(14, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, "Cancel From User");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](16, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "div", 38)(18, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](19, "Cancel Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](20, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](21, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](22, "div", 38)(23, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](24, "Refund Charge");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](25, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](26, "div", 38)(27, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](28, "Refund Amount");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](29, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](30, "div", 38)(31, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](32, "Cancel Remarks");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](33, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
  }
  if (rf & 2) {
    const ctx_r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r8.data2[0].cancelBranch || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r8.data2[0].cancelByUser || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r8.data2[0].cancelByUser || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](21, 7, ctx_r8.data2[0].cancelDate, "dd-MM-yyyy hh:mm a"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r8.data2[0].refundCharge || "0");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r8.data2[0].refundAmount || "0");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r8.data2[0].cancelRemarks || "");
  }
}
const _c0 = function () {
  return ["Booked", "Loaded", "Unloaded", "Missing", "Delivered", "Cancelled"];
};
function SearchGrnNumberComponent_div_30_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 26)(1, "div", 27)(2, "div")(3, "span", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, "SHIPMENT REFERENCE");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "h3");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "span");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "div", 29)(10, "span", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "span", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](14, "uppercase");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](15, SearchGrnNumberComponent_div_30_div_15_Template, 10, 4, "div", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](16, SearchGrnNumberComponent_div_30_div_16_Template, 23, 5, "div", 0);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "div", 33)(18, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](19, "Item Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](20, "div", 35);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](21, SearchGrnNumberComponent_div_30_div_21_Template, 25, 6, "div", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](22, "div", 33)(23, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](24, "Customer Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](25, "div", 35)(26, "div", 33)(27, "div", 37)(28, "div", 33)(29, "div", 38)(30, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](31, "LR No");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](32, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](33, "div", 38)(34, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](35, "Sender Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](36, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](37, "div", 38)(38, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](39, "Sender Phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](40, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](41, "div", 37)(42, "div", 33)(43, "div", 38)(44, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](45, "Receiver Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](46, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](47, "div", 38)(48, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](49, "Receiver Phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](50, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](51, "div", 33)(52, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](53, "Booking Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](54, "div", 35)(55, "div", 33)(56, "div", 37)(57, "div", 33)(58, "div", 38)(59, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](60, "From City");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](61, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](62, "div", 38)(63, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](64, "From Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](65, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](66, "div", 38)(67, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](68, "Book Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](69, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](70, "div", 38)(71, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](72, "Paid By");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](73, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](74, "div", 37)(75, "div", 33)(76, "div", 38)(77, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](78, "To City");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](79, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](80, "div", 38)(81, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](82, "To Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](83, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](84, "div", 38)(85, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](86, "Booking User");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](87, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](88, "div", 38)(89, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](90, "Booking Status");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](91, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](92, "div", 38)(93, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](94, "Booking Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](95, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](96, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](97, "div", 38)(98, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](99, "Parcel Quantity");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](100, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](101, "div", 38)(102, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](103, "Booking Remarks");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](104, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](105, "div", 33)(106, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](107, "Loading Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](108, "div", 35)(109, "div", 33)(110, "div", 38)(111, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](112, "Loading Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](113, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](114, "div", 38)(115, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](116, "Loading User");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](117, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](118, "div", 38)(119, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](120, "Loading Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](121, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](122, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](123, "div", 38)(124, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](125, "Loading Type");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](126, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](127, "div", 38)(128, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](129, "Route Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](130, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](131, "div", 38)(132, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](133, "Voucher No");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](134, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](135, "div", 33)(136, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](137, "Unloading Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](138, "div", 35)(139, "div", 33)(140, "div", 38)(141, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](142, "Unloading Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](143, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](144, "div", 38)(145, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](146, "Unloading By User");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](147, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](148, "div", 38)(149, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](150, "Unloading Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](151, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](152, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](153, "div", 38)(154, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](155, "Unloading Type");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](156, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](157, "div", 33)(158, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](159, "Delivery Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](160, "div", 35)(161, "div", 33)(162, "div", 38)(163, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](164, "Delivery Branch");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](165, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](166, "div", 38)(167, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](168, "Delivery By User");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](169, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](170, "div", 38)(171, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](172, "Delivery Date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](173, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](174, "date");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](175, "div", 38)(176, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](177, "Delivery Remarks");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](178, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](179, "div", 38)(180, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](181, "Delivery Receiver Name");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](182, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](183, "div", 38)(184, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](185, "Delivery Receiver Phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](186, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](187, "div", 38)(188, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](189, "Delivery Receiver GSTNo");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](190, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](191, SearchGrnNumberComponent_div_30_div_191_Template, 34, 10, "div", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](192, "div", 33)(193, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](194, "Charge Details");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](195, "div", 35)(196, "div", 33)(197, "div", 41)(198, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](199, "Parcel");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](200, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](201, "div", 41)(202, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](203, "Service");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](204, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](205, "div", 41)(206, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](207, "Hamali");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](208, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](209, "div", 41)(210, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](211, "Door Delivery");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](212, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](213, "div", 41)(214, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](215, "Door Pickup");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](216, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](217, "div", 41)(218, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](219, "Demurrage");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](220, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](221, "div", 41)(222, "label");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](223, "Grand Total");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](224, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r2.data2[0].lrNumber || ctx_r2.data2[0].grnNo);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate3"]("GRN ", ctx_r2.data2[0].grnNo, " \u00C3\u0192\u00E2\u20AC\u0161\u00C3\u201A\u00C2\u00B7 ", ctx_r2.data2[0].fromCity, " \u00C3\u0192\u00C2\u00A2\u00C3\u00A2\u00E2\u201A\u00AC\u00C2\u00A0\u00C3\u00A2\u00E2\u201A\u00AC\u00E2\u201E\u00A2 ", ctx_r2.data2[0].toCity, "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](64, _c0)[ctx_r2.data2[0].bookingStatus] || "Pending");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind1"](14, 50, ctx_r2.data2[0].bookingType));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r2.editing && ctx_r2.activeTab === "booking");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r2.data2[0].bookingStatus === 2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx_r2.data2[0].packages);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].lrNumber);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].senderName);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].senderMobile);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].receiverName);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].receiverMobile);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].fromCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].pickUpBranchname);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].pickUpBranchname);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].bookingType);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].toCity);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].dropBranchname);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].bookedBy);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpureFunction0"](65, _c0)[ctx_r2.data2[0].bookingStatus]);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](96, 52, ctx_r2.data2[0].bookingDate, "dd-MM-yyyy hh:mm a"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].totalQuantity);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].bookingRemarks || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].loadingBranchname || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].loadingByemp || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](122, 55, ctx_r2.data2[0].loadingDate, "dd-MM-yyyy hh:mm a"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].dispatchType || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].location || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].receiptNo || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].unloadingBranchname || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].unloadingByemp || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](152, 58, ctx_r2.data2[0].unloadingDate, "dd-MM-yyyy hh:mm a"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].dispatchType || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].deliveryBranchName || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].deliveryEmployee || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](174, 61, ctx_r2.data2[0].deliveryDate, "dd-MM-yyyy hh:mm a"));
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].deliveryRemarks || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].receiverName || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].receiverMobile || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].receiverGst || "");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx_r2.data2[0].bookingStatus === 5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].totalCharge);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].serviceCharges);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].hamaliCharges);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].doorDeliveryCharges);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].doorPickupCharges);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].demurrage || "0");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", ctx_r2.data2[0].grandTotal);
  }
}
class SearchGrnNumberComponent {
  get canEdit() {
    const row = this.data2?.[0];
    return row?.bookingStatus === 0 && !row?.loadingDate && (!row?.confirmationStatus || row.confirmationStatus === 'confirmed') && row?.fulfilment !== 'external';
  }
  startEdit() {
    if (!this.canEdit) return;
    this.activeTab = 'booking';
    this.editDraft = {
      ...this.data2[0]
    };
    this.editing = true;
  }
  saveEdit() {
    if (this.saving || !this.canEdit) return;
    if (!String(this.editDraft.senderName || '').trim() || !String(this.editDraft.receiverName || '').trim()) {
      this.toast.warning('Sender and receiver names are required');
      return;
    }
    if (!/^\d{10}$/.test(String(this.editDraft.senderMobile || '')) || !/^\d{10}$/.test(String(this.editDraft.receiverMobile || ''))) {
      this.toast.warning('Enter 10-digit sender and receiver phone numbers');
      return;
    }
    const payload = Object.fromEntries(this.editFields.map(field => [field.key, this.editDraft[field.key] ?? '']));
    this.saving = true;
    this.api.editBookedParcel(this.data2[0].grnNo, payload).subscribe({
      next: res => {
        this.saving = false;
        this.editing = false;
        this.data2 = [{
          ...this.data2[0],
          ...res.booking
        }];
        this.toast.success('Booking details updated');
      },
      error: error => {
        this.saving = false;
        this.toast.error(error?.error?.message || 'Unable to update booking');
      }
    });
  }
  constructor(api, activeroute, fb, router, toast) {
    this.api = api;
    this.activeroute = activeroute;
    this.fb = fb;
    this.router = router;
    this.toast = toast;
    this.embedded = false;
    this.activeTab = 'booking';
    this.editing = false;
    this.editDraft = {};
    this.editFields = [{
      key: 'senderName',
      label: 'Sender name'
    }, {
      key: 'senderMobile',
      label: 'Sender phone'
    }, {
      key: 'senderAddress',
      label: 'Sender address'
    }, {
      key: 'senderGst',
      label: 'Sender GST'
    }, {
      key: 'receiverName',
      label: 'Receiver name'
    }, {
      key: 'receiverMobile',
      label: 'Receiver phone'
    }, {
      key: 'receiverAddress',
      label: 'Receiver address'
    }, {
      key: 'receiverGst',
      label: 'Receiver GST'
    }, {
      key: 'remarks',
      label: 'Booking remarks'
    }];
    this.searchResult = [];
    this.idselectmsg = '';
    this.regname = [];
    this.errorMessage = '';
    this.searchField = 'grnNo'; // Default selection
    this.searchTerm = '';
    this.saving = false;
    this.form = this.fb.group({
      grnNo: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      receiverName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      receiverMobile: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.pattern(/^\+?\d{7,15}$/)]],
      toPayDeliveredAmount: [0, [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.min(0)]],
      lrNumber: ['']
    });
  }
  ngOnInit() {
    this.searchTerm = String(this.activeroute.snapshot.params['grnNo'] ?? '');
  }
  updateParcelStatus() {
    this.form.markAllAsTouched();
    if (this.saving || this.form.invalid) return;
    const due = this.data2?.[0]?.bookingType === 'toPay' ? Number(this.data2[0].grandTotal) : 0;
    if (Math.abs(Number(this.form.value.toPayDeliveredAmount) - due) > 0.001) {
      this.toast.warning('Confirm the full To Pay amount; other freight types collect zero');
      return;
    }
    this.saving = true;
    const payload = {
      grnNo: this.form.value.grnNo,
      receiverName: this.form.value.receiverName,
      receiverMobile: this.form.value.receiverMobile,
      toPayDeliveredAmount: Number(this.form.value.toPayDeliveredAmount)
    };
    this.api.ReceivedParcelUpdate(payload).subscribe(res => {
      this.saving = false;
      this.updata = res;
      // âœ… Show success message from backend if available
      if (res.message) {
        this.toast.success(res.message, 'Success');
      } else {
        this.toast.success('Parcel status updated successfully', 'Success');
      }
      // âœ… Redirect after short delayad
      setTimeout(() => {
        this.router.navigateByUrl('/', {
          skipLocationChange: true
        }).then(() => {
          this.router.navigate(['/booking']);
        });
      }, 500);
    }, error => {
      this.saving = false;
      console.error('Error updating status:', error);
      // âœ… Show error message from backend if available
      if (error.error && error.error.message) {
        this.toast.error(error.error.message, 'Error');
      } else {
        this.toast.error('Failed to update parcel status', 'Error');
      }
    });
  }
  searchUser() {
    if (this.searchTerm && this.searchTerm.trim() !== '' && this.searchField) {
      const searchPayload = {
        mobile: '',
        searchCustomer: '',
        grnNo: '',
        lrNumber: ''
      };
      switch (this.searchField) {
        case 'senderMobile':
          searchPayload.mobile = this.searchTerm.trim();
          break;
        case 'senderName':
          searchPayload.searchCustomer = this.searchTerm.trim();
          break;
        case 'grnNo':
          searchPayload.grnNo = this.searchTerm.trim();
          break;
        case 'lrNumber':
          searchPayload.lrNumber = this.searchTerm.trim();
          break;
      }
      this.api.GetSearch(searchPayload).subscribe(res => {
        this.data2 = res;
        this.activeTab = "booking";
        this.editing = false;
        const row = this.data2?.[0];
        if (row) this.form.patchValue({
          grnNo: row.grnNo,
          receiverName: row.receiverName,
          receiverMobile: row.receiverMobile,
          toPayDeliveredAmount: row.bookingType === 'toPay' ? row.grandTotal : 0
        });
      });
    }
  }
  static {
    this.ɵfac = function SearchGrnNumberComponent_Factory(t) {
      return new (t || SearchGrnNumberComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_2__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_6__.ToastrService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: SearchGrnNumberComponent,
      selectors: [["app-search-grn-number"]],
      inputs: {
        embedded: "embedded"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
      decls: 34,
      vars: 6,
      consts: [[4, "ngIf"], [1, "shipment-search-wrap"], [1, "shipment-search", 3, "ngSubmit"], [1, "shipment-search-label"], ["aria-hidden", "true", 1, "pi", "pi-search"], ["aria-label", "Search by", "name", "searchField", "required", "", 1, "form-select", 3, "ngModel", "ngModelChange"], ["value", "grnNo"], ["value", "lrNumber"], ["value", "senderMobile"], ["value", "senderName"], ["required", "", "type", "text", "name", "searchTerm", "aria-label", "Shipment search value", "placeholder", "Enter shipment number or customer details", 1, "form-control", 3, "ngModel", "ngModelChange"], [1, "shipment-search-actions"], ["type", "button", 1, "btn", "btn-outline-secondary", 3, "click"], ["type", "submit", "data-bs-toggle", "modal", "data-bs-target", "#extraLargeModal", 1, "btn", "btn-primary", 3, "disabled"], ["id", "extraLargeModal", "tabindex", "-1", "aria-labelledby", "extraLargeModalLabel", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-dialog", "modal-xl", "modal-dialog-centered", "modal-dialog-scrollable"], [1, "modal-content"], [1, "modal-header"], ["id", "extraLargeModalLabel", 1, "modal-title"], ["type", "button", "class", "btn btn-outline-secondary btn-sm ms-auto me-3", 3, "click", 4, "ngIf"], ["type", "button", "data-bs-dismiss", "modal", "aria-label", "Close", 1, "btn-close"], [1, "modal-body"], ["class", "shipment-details", 4, "ngIf"], [1, "modal-footer"], ["type", "button", "data-bs-dismiss", "modal", 1, "btn", "btn-secondary"], ["type", "button", 1, "btn", "btn-outline-secondary", "btn-sm", "ms-auto", "me-3", 3, "click"], [1, "shipment-details"], [1, "shipment-overview"], [1, "eyebrow"], [1, "shipment-badges"], [1, "status-badge"], [1, "payment-badge"], ["class", "edit-details", 4, "ngIf"], [1, "row"], [1, "col-12", "section-title"], [1, "col-12"], ["class", "row", 4, "ngFor", "ngForOf"], [1, "col-md-6"], [1, "col-md-6", "form-group"], ["type", "text", "readonly", "", 3, "value"], ["class", "row", 4, "ngIf"], [1, "col-md-4", "form-group"], [1, "edit-details"], [1, "section-title"], [1, "edit-grid"], [4, "ngFor", "ngForOf"], [1, "edit-actions"], ["type", "button", 1, "btn", "btn-outline-secondary", "btn-sm", 3, "disabled", "click"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 3, "disabled", "click"], [3, "ngModel", "name", "domesticPhone", "phoneInputActive", "ngModelChange"], [3, "formGroup"], [1, "col-md-4"], [1, "form-group"], ["type", "text", "formControlName", "grnNo", "hidden", "", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "receiverName", 3, "ngModel", "ngModelChange"], ["type", "text", "formControlName", "receiverMobile", "domesticPhone", "", 3, "ngModel", "ngModelChange"], [1, "form-group", "mt-4"], ["type", "number", "min", "0", "step", "0.01", "formControlName", "toPayDeliveredAmount", 3, "readOnly"], [1, "col-md-2", "form-group"]],
      template: function SearchGrnNumberComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](0, SearchGrnNumberComponent_app_header_0_Template, 1, 0, "app-header", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 1)(2, "form", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngSubmit", function SearchGrnNumberComponent_Template_form_ngSubmit_2_listener() {
            return ctx.searchUser();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "span", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "i", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "Find a shipment");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "select", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SearchGrnNumberComponent_Template_select_ngModelChange_6_listener($event) {
            return ctx.searchField = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](7, "option", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](8, "GRN number");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "option", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10, "LR number");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "option", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "Mobile number");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "option", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14, "Customer name");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](15, "input", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngModelChange", function SearchGrnNumberComponent_Template_input_ngModelChange_15_listener($event) {
            return ctx.searchTerm = $event;
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "div", 11)(17, "button", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function SearchGrnNumberComponent_Template_button_click_17_listener() {
            ctx.searchTerm = "";
            ctx.data2 = [];
            return ctx.errorMessage = "";
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](18, "Clear");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](19, "button", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](20, "Find shipment");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](21, "div", 14)(22, "div", 15)(23, "div", 16)(24, "div", 17)(25, "h5", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](26, "Shipment details");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](27, SearchGrnNumberComponent_button_27_Template, 2, 0, "button", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](28, "button", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](29, "div", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](30, SearchGrnNumberComponent_div_30_Template, 225, 66, "div", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](31, "div", 23)(32, "button", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](33, "Close");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.embedded);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.searchField);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngModel", ctx.searchTerm);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", !(ctx.searchTerm || "").trim());
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.canEdit && !ctx.editing);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.data2 == null ? null : ctx.data2.length);
        }
      },
      dependencies: [_shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_0__.DomesticPhoneDirective, _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.UpperCasePipe, _angular_common__WEBPACK_IMPORTED_MODULE_7__.DatePipe, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.MinValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgModel, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgForm, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n}\n\n.modal-dialog[_ngcontent-%COMP%] {\n  max-width: 1080px;\n}\n\n.modal-content[_ngcontent-%COMP%] {\n  border: 0;\n  border-radius: 16px;\n  overflow: hidden;\n  box-shadow: 0 20px 70px rgba(23, 45, 66, 0.2509803922);\n}\n\n.modal-header[_ngcontent-%COMP%], .modal-footer[_ngcontent-%COMP%] {\n  padding: 14px 22px;\n  background: #fff;\n  border-color: #e5ebef;\n}\n\n.modal-title[_ngcontent-%COMP%] {\n  font-size: 18px;\n  font-weight: 700;\n  color: #193449;\n}\n\n.modal-body[_ngcontent-%COMP%] {\n  padding: 20px 22px;\n  background: #f4f7f9;\n}\n\n.shipment-overview[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 16px;\n  padding: 18px 20px;\n  background: #fff;\n  border: 1px solid #dfe7ec;\n  border-radius: 10px;\n  margin-bottom: 18px;\n}\n\n.eyebrow[_ngcontent-%COMP%] {\n  font-size: 10px;\n  letter-spacing: 1.1px;\n  color: #6c7f8d;\n  font-weight: 700;\n}\n\n.shipment-overview[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 22px;\n  margin: 4px 0;\n  color: #17384c;\n  overflow-wrap: anywhere;\n}\n\n.shipment-overview[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  font-size: 12px;\n  color: #536b7b;\n}\n\n.shipment-badges[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  flex-wrap: wrap;\n}\n\n.shipment-badges[_ngcontent-%COMP%]   span[_ngcontent-%COMP%] {\n  padding: 5px 10px;\n  border-radius: 20px;\n  font-size: 11px;\n  font-weight: 700;\n  background: #e7f3ef;\n  color: #166454;\n}\n\n.shipment-badges[_ngcontent-%COMP%]   .payment-badge[_ngcontent-%COMP%] {\n  background: #edf1f6;\n  color: #435971;\n}\n\n.shipment-details[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%] {\n  background: #fff;\n  border: 1px solid #e1e8ee;\n  border-radius: 10px;\n  padding: 14px 16px;\n  margin: 0 0 14px;\n}\n\n.section-title[_ngcontent-%COMP%] {\n  font-size: 13px;\n  font-weight: 700;\n  color: #23485a;\n  border-bottom: 1px solid #e8eef1;\n  padding: 0 0 10px;\n  margin-bottom: 12px;\n  background: transparent;\n}\n\n.shipment-details[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%]    > .col-12[_ngcontent-%COMP%]:not(.section-title) {\n  padding: 0;\n}\n\n.shipment-details[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px 20px;\n  margin: 0;\n}\n\n.shipment-details[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > .col-md-6[_ngcontent-%COMP%]:not(.form-group), .shipment-details[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > .col-md-6[_ngcontent-%COMP%]:not(.form-group)    > .row[_ngcontent-%COMP%] {\n  display: contents;\n}\n\n.shipment-details[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]    > [class*=col-][_ngcontent-%COMP%] {\n  width: auto;\n  padding: 0;\n  min-width: 0;\n}\n\n.form-group[_ngcontent-%COMP%] {\n  margin: 0 !important;\n  min-width: 0;\n}\n\n.form-group[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  display: block;\n  font-size: 11px;\n  font-weight: 600;\n  color: #70818e;\n  margin-bottom: 3px;\n}\n\n.form-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  width: 100%;\n  min-height: 30px !important;\n  height: 30px !important;\n  padding: 4px 8px !important;\n  border: 1px solid #dce5eb !important;\n  border-radius: 5px !important;\n  font-size: 12px !important;\n  color: #243f51 !important;\n  box-shadow: none !important;\n}\n\n.form-group[_ngcontent-%COMP%]   input[readonly][_ngcontent-%COMP%] {\n  background: #f7f9fb !important;\n  border-color: transparent !important;\n}\n\n.form-group[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n\n.modal-footer[_ngcontent-%COMP%]   .btn[_ngcontent-%COMP%] {\n  font-size: 12px;\n  padding: 7px 20px;\n}\n\n.shipment-search[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 12px;\n  align-items: center;\n}\n\n.shipment-search-label[_ngcontent-%COMP%] {\n  white-space: nowrap;\n  font-weight: 600;\n}\n\n.shipment-search[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {\n  max-width: 180px;\n}\n\n.shipment-search-actions[_ngcontent-%COMP%] {\n  display: flex;\n  gap: 8px;\n  white-space: nowrap;\n}\n\n@media (max-width: 767px) {\n  .modal-body[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .shipment-overview[_ngcontent-%COMP%] {\n    align-items: flex-start;\n    padding: 14px;\n    flex-direction: column;\n  }\n  .shipment-details[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] {\n    grid-template-columns: repeat(2, minmax(0, 1fr));\n    gap: 12px;\n  }\n  .shipment-details[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%] {\n    padding: 12px;\n  }\n  .shipment-search[_ngcontent-%COMP%] {\n    flex-wrap: wrap;\n  }\n  .shipment-search[_ngcontent-%COMP%]   .form-select[_ngcontent-%COMP%] {\n    max-width: none;\n  }\n  .shipment-search-actions[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n@media (max-width: 420px) {\n  .shipment-details[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%]   .row[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n  }\n  .shipment-overview[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n    font-size: 18px;\n  }\n}\n.shipment-details[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%] {\n  border: 0;\n  border-radius: 0;\n  margin: 0;\n  padding: 12px 16px;\n}\n\n.shipment-details[_ngcontent-%COMP%]    > .row[hidden][_ngcontent-%COMP%] {\n  display: none !important;\n}\n\n.shipment-overview[_ngcontent-%COMP%] {\n  padding: 12px 16px;\n  margin-bottom: 8px;\n}\n\n.shipment-overview[_ngcontent-%COMP%]   h3[_ngcontent-%COMP%] {\n  font-size: 18px;\n}\n\n.edit-details[_ngcontent-%COMP%] {\n  background: white;\n  padding: 14px;\n}\n\n.edit-grid[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 12px;\n}\n\n.edit-grid[_ngcontent-%COMP%]   label[_ngcontent-%COMP%] {\n  font-size: 11px;\n  color: #627888;\n}\n\n.edit-grid[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  border: 1px solid #d6e0e7;\n  border-radius: 5px;\n  padding: 6px;\n  margin-top: 3px;\n}\n\n.edit-actions[_ngcontent-%COMP%] {\n  display: flex;\n  justify-content: flex-end;\n  gap: 8px;\n  margin-top: 14px;\n}\n\n@media (max-width: 600px) {\n  .edit-grid[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr 1fr;\n  }\n}\n.shipment-details[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%] {\n  margin: 0 0 12px;\n  padding: 12px 16px;\n  border: 1px solid #e1e8ee;\n  border-radius: 8px;\n}\n\n.section-title[_ngcontent-%COMP%] {\n  background: #eaf2f3;\n  color: #204856;\n  border: 0;\n  border-left: 3px solid #548c83;\n  border-radius: 4px;\n  padding: 8px 10px;\n  margin-bottom: 12px;\n  font-size: 12px;\n}\n\n.shipment-details[_ngcontent-%COMP%]    > .row[_ngcontent-%COMP%]:nth-of-type(even)   .section-title[_ngcontent-%COMP%] {\n  background: #edf2f7;\n  border-left-color: #718da7;\n}\n\n.edit-details[_ngcontent-%COMP%] {\n  margin-bottom: 12px;\n  border: 1px solid #dce5eb;\n  border-radius: 8px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvQnJhbmNoL1dpZGdldHMvc2VhcmNoLWdybi1udW1iZXIvc2VhcmNoLWdybi1udW1iZXIuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFBTSxjQUFBO0FBRU47O0FBRm9CO0VBQWMsaUJBQUE7QUFNbEM7O0FBTm1EO0VBQWUsU0FBQTtFQUFTLG1CQUFBO0VBQW1CLGdCQUFBO0VBQWdCLHNEQUFBO0FBYTlHOztBQWIrSTtFQUE0QixrQkFBQTtFQUFrQixnQkFBQTtFQUFnQixxQkFBQTtBQW1CN007O0FBbkJrTztFQUFhLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixjQUFBO0FBeUI5UTs7QUF6QjRSO0VBQVksa0JBQUE7RUFBa0IsbUJBQUE7QUE4QjFUOztBQTlCNlU7RUFBbUIsYUFBQTtFQUFhLDhCQUFBO0VBQThCLG1CQUFBO0VBQW1CLFNBQUE7RUFBUyxrQkFBQTtFQUFrQixnQkFBQTtFQUFnQix5QkFBQTtFQUF5QixtQkFBQTtFQUFtQixtQkFBQTtBQTBDcmY7O0FBMUN3Z0I7RUFBUyxlQUFBO0VBQWUscUJBQUE7RUFBcUIsY0FBQTtFQUFjLGdCQUFBO0FBaURua0I7O0FBakRtbEI7RUFBc0IsZUFBQTtFQUFlLGFBQUE7RUFBYSxjQUFBO0VBQWMsdUJBQUE7QUF3RG5wQjs7QUF4RDBxQjtFQUF3QixlQUFBO0VBQWUsY0FBQTtBQTZEanRCOztBQTdEK3RCO0VBQWlCLGFBQUE7RUFBYSxRQUFBO0VBQVEsZUFBQTtBQW1FcndCOztBQW5Fb3hCO0VBQXNCLGlCQUFBO0VBQWlCLG1CQUFBO0VBQW1CLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixtQkFBQTtFQUFtQixjQUFBO0FBNEVoNEI7O0FBNUU4NEI7RUFBZ0MsbUJBQUE7RUFBbUIsY0FBQTtBQWlGajhCOztBQWpGKzhCO0VBQXVCLGdCQUFBO0VBQWdCLHlCQUFBO0VBQXlCLG1CQUFBO0VBQW1CLGtCQUFBO0VBQWtCLGdCQUFBO0FBeUZwakM7O0FBekZva0M7RUFBZSxlQUFBO0VBQWUsZ0JBQUE7RUFBZ0IsY0FBQTtFQUFjLGdDQUFBO0VBQWdDLGlCQUFBO0VBQWlCLG1CQUFBO0VBQW1CLHVCQUFBO0FBbUdwc0M7O0FBbkcydEM7RUFBbUQsVUFBQTtBQXVHOXdDOztBQXZHd3hDO0VBQTRCLGFBQUE7RUFBYSxnREFBQTtFQUE4QyxjQUFBO0VBQWMsU0FBQTtBQThHNzNDOztBQTlHczRDO0VBQW1ILGlCQUFBO0FBa0h6L0M7O0FBbEgwZ0Q7RUFBMEMsV0FBQTtFQUFXLFVBQUE7RUFBVSxZQUFBO0FBd0h6a0Q7O0FBeEhxbEQ7RUFBWSxvQkFBQTtFQUFtQixZQUFBO0FBNkhwbkQ7O0FBN0hnb0Q7RUFBa0IsY0FBQTtFQUFjLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixjQUFBO0VBQWMsa0JBQUE7QUFxSTdzRDs7QUFySSt0RDtFQUFrQixXQUFBO0VBQVcsMkJBQUE7RUFBMEIsdUJBQUE7RUFBc0IsMkJBQUE7RUFBMEIsb0NBQUE7RUFBbUMsNkJBQUE7RUFBNEIsMEJBQUE7RUFBeUIseUJBQUE7RUFBd0IsMkJBQUE7QUFpSnQ3RDs7QUFqSmc5RDtFQUE0Qiw4QkFBQTtFQUE2QixvQ0FBQTtBQXNKemdFOztBQXRKNGlFO0VBQWlCLGVBQUE7QUEwSjdqRTs7QUExSjRrRTtFQUFtQixlQUFBO0VBQWUsaUJBQUE7QUErSjltRTs7QUEvSituRTtFQUFpQixhQUFBO0VBQWEsU0FBQTtFQUFTLG1CQUFBO0FBcUt0cUU7O0FBckt5ckU7RUFBdUIsbUJBQUE7RUFBbUIsZ0JBQUE7QUEwS251RTs7QUExS212RTtFQUE4QixnQkFBQTtBQThLanhFOztBQTlLaXlFO0VBQXlCLGFBQUE7RUFBYSxRQUFBO0VBQVEsbUJBQUE7QUFvTC8wRTs7QUFwTGsyRTtFQUF3QjtJQUFZLGFBQUE7RUF5THA0RTtFQXpMaTVFO0lBQW1CLHVCQUFBO0lBQXVCLGFBQUE7SUFBYSxzQkFBQTtFQThMeDhFO0VBOUw4OUU7SUFBNEIsZ0RBQUE7SUFBOEMsU0FBQTtFQWtNeGlGO0VBbE1pakY7SUFBdUIsYUFBQTtFQXFNeGtGO0VBck1xbEY7SUFBaUIsZUFBQTtFQXdNdG1GO0VBeE1xbkY7SUFBOEIsZUFBQTtFQTJNbnBGO0VBM01rcUY7SUFBeUIsV0FBQTtFQThNM3JGO0FBQ0Y7QUEvTXlzRjtFQUF3QjtJQUE0QiwwQkFBQTtFQW1OM3ZGO0VBbk5xeEY7SUFBc0IsZUFBQTtFQXNOM3lGO0FBQ0Y7QUF0TkE7RUFBdUIsU0FBQTtFQUFTLGdCQUFBO0VBQWdCLFNBQUE7RUFBUyxrQkFBQTtBQTROekQ7O0FBNU4yRTtFQUErQix3QkFBQTtBQWdPMUc7O0FBaE9pSTtFQUFtQixrQkFBQTtFQUFrQixrQkFBQTtBQXFPdEs7O0FBck93TDtFQUFzQixlQUFBO0FBeU85TTs7QUF6TzZOO0VBQWMsaUJBQUE7RUFBaUIsYUFBQTtBQThPNVA7O0FBOU95UTtFQUFXLGFBQUE7RUFBYSxnREFBQTtFQUE4QyxTQUFBO0FBb1AvVTs7QUFwUHdWO0VBQWlCLGVBQUE7RUFBZSxjQUFBO0FBeVB4WDs7QUF6UHNZO0VBQWlCLGNBQUE7RUFBYyxXQUFBO0VBQVcseUJBQUE7RUFBeUIsa0JBQUE7RUFBa0IsWUFBQTtFQUFZLGVBQUE7QUFrUXZlOztBQWxRc2Y7RUFBYyxhQUFBO0VBQWEseUJBQUE7RUFBeUIsUUFBQTtFQUFRLGdCQUFBO0FBeVFsakI7O0FBelFra0I7RUFBd0I7SUFBVyw4QkFBQTtFQThRbm1CO0FBQ0Y7QUE3UUE7RUFBdUIsZ0JBQUE7RUFBZ0Isa0JBQUE7RUFBa0IseUJBQUE7RUFBeUIsa0JBQUE7QUFtUmxGOztBQW5Sb0c7RUFBZSxtQkFBQTtFQUFtQixjQUFBO0VBQWMsU0FBQTtFQUFTLDhCQUFBO0VBQThCLGtCQUFBO0VBQWtCLGlCQUFBO0VBQWlCLG1CQUFBO0VBQW1CLGVBQUE7QUE4UmpQOztBQTlSZ1E7RUFBd0QsbUJBQUE7RUFBbUIsMEJBQUE7QUFtUzNVOztBQW5TcVc7RUFBYyxtQkFBQTtFQUFtQix5QkFBQTtFQUF5QixrQkFBQTtBQXlTL1oiLCJzb3VyY2VzQ29udGVudCI6WyI6aG9zdHtkaXNwbGF5OmJsb2NrfS5tb2RhbC1kaWFsb2d7bWF4LXdpZHRoOjEwODBweH0ubW9kYWwtY29udGVudHtib3JkZXI6MDtib3JkZXItcmFkaXVzOjE2cHg7b3ZlcmZsb3c6aGlkZGVuO2JveC1zaGFkb3c6MCAyMHB4IDcwcHggIzE3MmQ0MjQwfS5tb2RhbC1oZWFkZXIsLm1vZGFsLWZvb3RlcntwYWRkaW5nOjE0cHggMjJweDtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyLWNvbG9yOiNlNWViZWZ9Lm1vZGFsLXRpdGxle2ZvbnQtc2l6ZToxOHB4O2ZvbnQtd2VpZ2h0OjcwMDtjb2xvcjojMTkzNDQ5fS5tb2RhbC1ib2R5e3BhZGRpbmc6MjBweCAyMnB4O2JhY2tncm91bmQ6I2Y0ZjdmOX0uc2hpcG1lbnQtb3ZlcnZpZXd7ZGlzcGxheTpmbGV4O2p1c3RpZnktY29udGVudDpzcGFjZS1iZXR3ZWVuO2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTZweDtwYWRkaW5nOjE4cHggMjBweDtiYWNrZ3JvdW5kOiNmZmY7Ym9yZGVyOjFweCBzb2xpZCAjZGZlN2VjO2JvcmRlci1yYWRpdXM6MTBweDttYXJnaW4tYm90dG9tOjE4cHh9LmV5ZWJyb3d7Zm9udC1zaXplOjEwcHg7bGV0dGVyLXNwYWNpbmc6MS4xcHg7Y29sb3I6IzZjN2Y4ZDtmb250LXdlaWdodDo3MDB9LnNoaXBtZW50LW92ZXJ2aWV3IGgze2ZvbnQtc2l6ZToyMnB4O21hcmdpbjo0cHggMDtjb2xvcjojMTczODRjO292ZXJmbG93LXdyYXA6YW55d2hlcmV9LnNoaXBtZW50LW92ZXJ2aWV3IHNwYW57Zm9udC1zaXplOjEycHg7Y29sb3I6IzUzNmI3Yn0uc2hpcG1lbnQtYmFkZ2Vze2Rpc3BsYXk6ZmxleDtnYXA6OHB4O2ZsZXgtd3JhcDp3cmFwfS5zaGlwbWVudC1iYWRnZXMgc3BhbntwYWRkaW5nOjVweCAxMHB4O2JvcmRlci1yYWRpdXM6MjBweDtmb250LXNpemU6MTFweDtmb250LXdlaWdodDo3MDA7YmFja2dyb3VuZDojZTdmM2VmO2NvbG9yOiMxNjY0NTR9LnNoaXBtZW50LWJhZGdlcyAucGF5bWVudC1iYWRnZXtiYWNrZ3JvdW5kOiNlZGYxZjY7Y29sb3I6IzQzNTk3MX0uc2hpcG1lbnQtZGV0YWlscz4ucm93e2JhY2tncm91bmQ6I2ZmZjtib3JkZXI6MXB4IHNvbGlkICNlMWU4ZWU7Ym9yZGVyLXJhZGl1czoxMHB4O3BhZGRpbmc6MTRweCAxNnB4O21hcmdpbjowIDAgMTRweH0uc2VjdGlvbi10aXRsZXtmb250LXNpemU6MTNweDtmb250LXdlaWdodDo3MDA7Y29sb3I6IzIzNDg1YTtib3JkZXItYm90dG9tOjFweCBzb2xpZCAjZThlZWYxO3BhZGRpbmc6MCAwIDEwcHg7bWFyZ2luLWJvdHRvbToxMnB4O2JhY2tncm91bmQ6dHJhbnNwYXJlbnR9LnNoaXBtZW50LWRldGFpbHM+LnJvdz4uY29sLTEyOm5vdCguc2VjdGlvbi10aXRsZSl7cGFkZGluZzowfS5zaGlwbWVudC1kZXRhaWxzIC5yb3cgLnJvd3tkaXNwbGF5OmdyaWQ7Z3JpZC10ZW1wbGF0ZS1jb2x1bW5zOnJlcGVhdCgzLG1pbm1heCgwLDFmcikpO2dhcDoxMHB4IDIwcHg7bWFyZ2luOjB9LnNoaXBtZW50LWRldGFpbHMgLnJvdyAucm93Pi5jb2wtbWQtNjpub3QoLmZvcm0tZ3JvdXApLC5zaGlwbWVudC1kZXRhaWxzIC5yb3cgLnJvdz4uY29sLW1kLTY6bm90KC5mb3JtLWdyb3VwKT4ucm93e2Rpc3BsYXk6Y29udGVudHN9LnNoaXBtZW50LWRldGFpbHMgLnJvdyAucm93PltjbGFzcyo9Y29sLV17d2lkdGg6YXV0bztwYWRkaW5nOjA7bWluLXdpZHRoOjB9LmZvcm0tZ3JvdXB7bWFyZ2luOjAhaW1wb3J0YW50O21pbi13aWR0aDowfS5mb3JtLWdyb3VwIGxhYmVse2Rpc3BsYXk6YmxvY2s7Zm9udC1zaXplOjExcHg7Zm9udC13ZWlnaHQ6NjAwO2NvbG9yOiM3MDgxOGU7bWFyZ2luLWJvdHRvbTozcHh9LmZvcm0tZ3JvdXAgaW5wdXR7d2lkdGg6MTAwJTttaW4taGVpZ2h0OjMwcHghaW1wb3J0YW50O2hlaWdodDozMHB4IWltcG9ydGFudDtwYWRkaW5nOjRweCA4cHghaW1wb3J0YW50O2JvcmRlcjoxcHggc29saWQgI2RjZTVlYiFpbXBvcnRhbnQ7Ym9yZGVyLXJhZGl1czo1cHghaW1wb3J0YW50O2ZvbnQtc2l6ZToxMnB4IWltcG9ydGFudDtjb2xvcjojMjQzZjUxIWltcG9ydGFudDtib3gtc2hhZG93Om5vbmUhaW1wb3J0YW50fS5mb3JtLWdyb3VwIGlucHV0W3JlYWRvbmx5XXtiYWNrZ3JvdW5kOiNmN2Y5ZmIhaW1wb3J0YW50O2JvcmRlci1jb2xvcjp0cmFuc3BhcmVudCFpbXBvcnRhbnR9LmZvcm0tZ3JvdXAgLmJ0bnttYXJnaW4tdG9wOjhweH0ubW9kYWwtZm9vdGVyIC5idG57Zm9udC1zaXplOjEycHg7cGFkZGluZzo3cHggMjBweH0uc2hpcG1lbnQtc2VhcmNoe2Rpc3BsYXk6ZmxleDtnYXA6MTJweDthbGlnbi1pdGVtczpjZW50ZXJ9LnNoaXBtZW50LXNlYXJjaC1sYWJlbHt3aGl0ZS1zcGFjZTpub3dyYXA7Zm9udC13ZWlnaHQ6NjAwfS5zaGlwbWVudC1zZWFyY2ggLmZvcm0tc2VsZWN0e21heC13aWR0aDoxODBweH0uc2hpcG1lbnQtc2VhcmNoLWFjdGlvbnN7ZGlzcGxheTpmbGV4O2dhcDo4cHg7d2hpdGUtc3BhY2U6bm93cmFwfUBtZWRpYShtYXgtd2lkdGg6NzY3cHgpey5tb2RhbC1ib2R5e3BhZGRpbmc6MTJweH0uc2hpcG1lbnQtb3ZlcnZpZXd7YWxpZ24taXRlbXM6ZmxleC1zdGFydDtwYWRkaW5nOjE0cHg7ZmxleC1kaXJlY3Rpb246Y29sdW1ufS5zaGlwbWVudC1kZXRhaWxzIC5yb3cgLnJvd3tncmlkLXRlbXBsYXRlLWNvbHVtbnM6cmVwZWF0KDIsbWlubWF4KDAsMWZyKSk7Z2FwOjEycHh9LnNoaXBtZW50LWRldGFpbHM+LnJvd3twYWRkaW5nOjEycHh9LnNoaXBtZW50LXNlYXJjaHtmbGV4LXdyYXA6d3JhcH0uc2hpcG1lbnQtc2VhcmNoIC5mb3JtLXNlbGVjdHttYXgtd2lkdGg6bm9uZX0uc2hpcG1lbnQtc2VhcmNoLWFjdGlvbnN7d2lkdGg6MTAwJX19QG1lZGlhKG1heC13aWR0aDo0MjBweCl7LnNoaXBtZW50LWRldGFpbHMgLnJvdyAucm93e2dyaWQtdGVtcGxhdGUtY29sdW1uczoxZnJ9LnNoaXBtZW50LW92ZXJ2aWV3IGgze2ZvbnQtc2l6ZToxOHB4fX1cbi5zaGlwbWVudC1kZXRhaWxzPi5yb3d7Ym9yZGVyOjA7Ym9yZGVyLXJhZGl1czowO21hcmdpbjowO3BhZGRpbmc6MTJweCAxNnB4fS5zaGlwbWVudC1kZXRhaWxzPi5yb3dbaGlkZGVuXXtkaXNwbGF5Om5vbmUhaW1wb3J0YW50fS5zaGlwbWVudC1vdmVydmlld3twYWRkaW5nOjEycHggMTZweDttYXJnaW4tYm90dG9tOjhweH0uc2hpcG1lbnQtb3ZlcnZpZXcgaDN7Zm9udC1zaXplOjE4cHh9LmVkaXQtZGV0YWlsc3tiYWNrZ3JvdW5kOndoaXRlO3BhZGRpbmc6MTRweH0uZWRpdC1ncmlke2Rpc3BsYXk6Z3JpZDtncmlkLXRlbXBsYXRlLWNvbHVtbnM6cmVwZWF0KDMsbWlubWF4KDAsMWZyKSk7Z2FwOjEycHh9LmVkaXQtZ3JpZCBsYWJlbHtmb250LXNpemU6MTFweDtjb2xvcjojNjI3ODg4fS5lZGl0LWdyaWQgaW5wdXR7ZGlzcGxheTpibG9jazt3aWR0aDoxMDAlO2JvcmRlcjoxcHggc29saWQgI2Q2ZTBlNztib3JkZXItcmFkaXVzOjVweDtwYWRkaW5nOjZweDttYXJnaW4tdG9wOjNweH0uZWRpdC1hY3Rpb25ze2Rpc3BsYXk6ZmxleDtqdXN0aWZ5LWNvbnRlbnQ6ZmxleC1lbmQ7Z2FwOjhweDttYXJnaW4tdG9wOjE0cHh9QG1lZGlhKG1heC13aWR0aDo2MDBweCl7LmVkaXQtZ3JpZHtncmlkLXRlbXBsYXRlLWNvbHVtbnM6MWZyIDFmcn19XG5cclxuLnNoaXBtZW50LWRldGFpbHM+LnJvd3ttYXJnaW46MCAwIDEycHg7cGFkZGluZzoxMnB4IDE2cHg7Ym9yZGVyOjFweCBzb2xpZCAjZTFlOGVlO2JvcmRlci1yYWRpdXM6OHB4fS5zZWN0aW9uLXRpdGxle2JhY2tncm91bmQ6I2VhZjJmMztjb2xvcjojMjA0ODU2O2JvcmRlcjowO2JvcmRlci1sZWZ0OjNweCBzb2xpZCAjNTQ4YzgzO2JvcmRlci1yYWRpdXM6NHB4O3BhZGRpbmc6OHB4IDEwcHg7bWFyZ2luLWJvdHRvbToxMnB4O2ZvbnQtc2l6ZToxMnB4fS5zaGlwbWVudC1kZXRhaWxzPi5yb3c6bnRoLW9mLXR5cGUoZXZlbikgLnNlY3Rpb24tdGl0bGV7YmFja2dyb3VuZDojZWRmMmY3O2JvcmRlci1sZWZ0LWNvbG9yOiM3MThkYTd9LmVkaXQtZGV0YWlsc3ttYXJnaW4tYm90dG9tOjEycHg7Ym9yZGVyOjFweCBzb2xpZCAjZGNlNWViO2JvcmRlci1yYWRpdXM6OHB4fVxyXG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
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
//# sourceMappingURL=default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts.js.map