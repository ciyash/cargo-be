"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_Branch_Cfmaster_add-cfmaster_add-cfmaster_component_ts"],{

/***/ 1829:
/*!************************************************************************!*\
  !*** ./src/app/Branch/Cfmaster/add-cfmaster/add-cfmaster.component.ts ***!
  \************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AddCreditPartyComponent: () => (/* binding */ AddCreditPartyComponent)
/* harmony export */ });
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../USER/header/header.component */ 36986);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/api */ 17780);












function AddCreditPartyComponent_option_95_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "option", 60);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r2 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", city_r2.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](city_r2.cityName);
  }
}
function AddCreditPartyComponent_small_96_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "small", 61);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r1.cityError);
  }
}
class AddCreditPartyComponent {
  showDialog(row) {
    this.visible = true;
    this.repd = row;
  }
  constructor(fb, api, messageService, router) {
    this.fb = fb;
    this.api = api;
    this.messageService = messageService;
    this.router = router;
    this.citydata = [];
    this.cityError = '';
    this.loading = true;
    this.errorsMessage = '';
    this.msg = '';
    this.visible = false;
    this.form = this.fb.group({
      gst: [''],
      country: ['India'],
      state: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      city: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      code: [''],
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      phone: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      email: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      address: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      senderName: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      senderMobile: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      creditDaysLimit: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      exDate: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required]
    });
  }
  ngOnInit() {
    this.api.GetCities().subscribe({
      next: rows => {
        this.citydata = rows;
      },
      error: () => {
        this.cityError = 'Could not load company cities. Please reload.';
      }
    });
  }
  Add() {
    const payload = {
      gst: this.form.value.gst,
      country: this.form.value.country,
      state: this.form.value.state,
      city: this.form.value.city,
      code: this.form.value.code,
      name: this.form.value.name,
      email: this.form.value.email,
      phone: this.form.value.phone,
      address: this.form.value.address,
      senderName: this.form.value.senderName,
      senderMobile: this.form.value.senderMobile,
      creditDaysLimit: this.form.value.creditDaysLimit,
      exDate: this.form.value.exDate
    };
    this.api.createCreditParty(payload).subscribe({
      next: () => {
        this.messageService.add({
          severity: 'success',
          summary: 'success',
          detail: 'Credit party created'
        });
        setTimeout(() => {
          this.router.navigateByUrl('/', {
            skipLocationChange: true
          }).then(() => {
            this.router.navigate(['/credit-parties']);
          });
        }, 500);
      },
      error: error => {
        console.error('Create Master Type failed:', error);
        alert('Create Master Type Failed. Please try again.');
      }
    });
  }
  static {
    this.ɵfac = function AddCreditPartyComponent_Factory(t) {
      return new (t || AddCreditPartyComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_2__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](primeng_api__WEBPACK_IMPORTED_MODULE_5__.MessageService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: AddCreditPartyComponent,
      selectors: [["app-add-cfmaster"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
      decls: 136,
      vars: 5,
      consts: [[1, "text-center", "text-danger"], [1, "container", 2, "border", "#3C3C3C 1px solid", "border-radius", "15px", "background-color", "aliceblue"], ["novalidate", "", 3, "formGroup"], [1, "container", "pb-3"], [1, "row", "pt-3"], [1, "col-md-4", "col-sm-12"], [1, "form-label"], ["type", "text", "formControlName", "gst", 1, "form-control", "form-select-sm"], ["id", "password1", "formControlName", "state", "required", "", 1, "form-control"], ["value", ""], ["value", "Telangana"], ["value", "Andhra Pradesh"], ["value", "Arunachal Pradesh"], ["value", "Assam"], ["value", "Bihar"], ["value", "Chhattisgarh"], ["value", "Goa"], ["value", "Gujarat"], ["value", "Haryana"], ["value", "Himachal Pradesh"], ["value", "Jammu and Kashmir"], ["value", "Jharkhand"], ["value", "Karnataka"], ["value", "Kerala"], ["value", "Madhya Pradesh"], ["value", "Maharashtra"], ["value", "Manipur"], ["value", "Meghalaya"], ["value", "Mizoram"], ["value", "Nagaland"], ["value", "Odisha"], ["value", "Punjab"], ["value", "Rajasthan"], ["value", "Sikkim"], ["value", "Tamil Nadu"], ["value", "Tripura"], ["value", "Uttarakhand"], ["value", "Uttar Pradesh"], ["value", "West Bengal"], ["value", "Andaman and Nicobar Islands"], ["value", "Chandigarh"], ["value", "Dadra and Nagar Haveli"], ["value", "Daman and Diu"], ["value", "Delhi"], ["value", "Lakshadweep"], ["value", "Puducherry"], ["formControlName", "city", 1, "form-select", "form-select-sm"], [3, "value", 4, "ngFor", "ngForOf"], ["class", "text-danger", 4, "ngIf"], ["type", "text", "formControlName", "code", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "name", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "phone", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "email", "formControlName", "email", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "address", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "senderName", 1, "form-control", "form-select-sm"], ["type", "text", "formControlName", "senderMobile", "domesticPhone", "", 1, "form-control", "form-select-sm"], ["type", "number", "formControlName", "creditDaysLimit", 1, "form-control", "form-select-sm"], ["type", "date", "formControlName", "exDate", 1, "form-control", "form-select-sm"], [1, "col-md-3", "d-flex", "align-items-end", "mt-2"], ["type", "button", 1, "btn", "btn-primary", "btn-sm", 2, "width", "10rem", 3, "disabled", "click"], [3, "value"], [1, "text-danger"]],
      template: function AddCreditPartyComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "h4", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](2, "Add Credit Party");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](3, "div", 1)(4, "form", 2)(5, "div", 3)(6, "div", 4)(7, "div", 5)(8, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](9, "GST No");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](10, "input", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "div", 5)(12, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](13, "State");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "select", 8)(15, "option", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](16, "Select State");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "option", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](18, "Telangana");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](19, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](20, "Andhra Pradesh ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](21, "option", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](22, "Arunachal Pradesh");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](23, "option", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](24, "Assam");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](25, "option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](26, "Bihar");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](28, "Chhattisgarh");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](29, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](30, "Goa");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](31, "option", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](32, "Gujarat");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](33, "option", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](34, "Haryana");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](35, "option", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](36, "Himachal Pradesh");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](37, "option", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](38, "Jammu and Kashmir");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](39, "option", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](40, "Jharkhand");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](41, "option", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](42, "Karnataka");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](43, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](44, "Kerala");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](45, "option", 24);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](46, "Madhya Pradesh");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](47, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](48, "Maharashtra");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](49, "option", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](50, "Manipur");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](51, "option", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](52, "Meghalaya");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](53, "option", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](54, "Mizoram");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](55, "option", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](56, "Nagaland");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](57, "option", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](58, "Odisha");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](59, "option", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](60, "Punjab");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](61, "option", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](62, "Rajasthan");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](63, "option", 33);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](64, "Sikkim");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](65, "option", 34);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](66, "Tamil Nadu");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](67, "option", 35);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](68, "Tripura");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](69, "option", 36);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](70, "Uttarakhand");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](71, "option", 37);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](72, "Uttar Pradesh");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](73, "option", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](74, "West Bengal");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](75, "option", 39);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](76, "Andaman and Nicobar Islands");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](77, "option", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](78, "Chandigarh");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](79, "option", 41);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](80, "Dadra and Nagar Haveli");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](81, "option", 42);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](82, "Daman and Diu");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](83, "option", 43);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](84, "Delhi");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](85, "option", 44);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](86, "Lakshadweep");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](87, "option", 45);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](88, "Puducherry");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](89, "div", 5)(90, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](91, "City");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](92, "select", 46)(93, "option", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](94);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](95, AddCreditPartyComponent_option_95_Template, 2, 2, "option", 47);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](96, AddCreditPartyComponent_small_96_Template, 2, 1, "small", 48);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](97, "div", 5)(98, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](99, "Code");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](100, "input", 49);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](101, "div", 5)(102, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](103, "Company Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](104, "input", 50);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](105, "div", 5)(106, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](107, "Phone");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](108, "input", 51);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](109, "div", 5)(110, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](111, "Email");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](112, "input", 52);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](113, "div", 5)(114, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](115, "Address");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](116, "input", 53);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](117, "div", 5)(118, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](119, "Sender Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](120, "input", 54);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](121, "div", 5)(122, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](123, "Sender Mobile No");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](124, "input", 55);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](125, "div", 5)(126, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](127, "Credit Limit");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](128, "input", 56);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](129, "div", 5)(130, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](131, "Exp Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](132, "input", 57);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](133, "div", 58)(134, "button", 59);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function AddCreditPartyComponent_Template_button_click_134_listener() {
            return ctx.Add();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](135, "Submit");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](90);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx.citydata.length ? "Select city" : "No company cities available");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.citydata);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.cityError);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](38);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", !ctx.form.valid);
        }
      },
      dependencies: [_shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_0__.DomesticPhoneDirective, _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent],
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
//# sourceMappingURL=src_app_Branch_Cfmaster_add-cfmaster_add-cfmaster_component_ts.js.map