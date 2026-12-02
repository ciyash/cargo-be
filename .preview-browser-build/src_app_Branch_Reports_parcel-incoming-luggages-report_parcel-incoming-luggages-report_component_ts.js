"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_Branch_Reports_parcel-incoming-luggages-report_parcel-incoming-luggages-report_component_ts"],{

/***/ 74725:
/*!*************************************************************************************************************!*\
  !*** ./src/app/Branch/Reports/parcel-incoming-luggages-report/parcel-incoming-luggages-report.component.ts ***!
  \*************************************************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ParcelIncomingLuggagesReportComponent: () => (/* binding */ ParcelIncomingLuggagesReportComponent)
/* harmony export */ });
/* harmony import */ var src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../shared/route-cities.module */ 36805);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../USER/header/header.component */ 36986);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);










const _c0 = ["selectElem"];
const _c1 = ["pickupbranch"];
const _c2 = ["selectElem2"];
const _c3 = ["droupbranch"];
function ParcelIncomingLuggagesReportComponent_div_13_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " From Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function ParcelIncomingLuggagesReportComponent_div_18_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " To Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function ParcelIncomingLuggagesReportComponent_option_26_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row2_r10 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", row2_r10.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](row2_r10.cityName);
  }
}
function ParcelIncomingLuggagesReportComponent_option_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r11 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", row_r11.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](row_r11.cityName);
  }
}
function ParcelIncomingLuggagesReportComponent_option_43_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row4_r12 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", row4_r12.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", row4_r12.name, " ");
  }
}
function ParcelIncomingLuggagesReportComponent_option_51_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "option", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row1_r13 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("value", row1_r13.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate1"](" ", row1_r13.name, " ");
  }
}
class ParcelIncomingLuggagesReportComponent {
  constructor(api, fb) {
    this.api = api;
    this.fb = fb;
    this.today = new Date();
    this.form = this.fb.group({
      // fromDate: ['', Validators.required],
      // toDate: ['', Validators.required],
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      fromCity: [''],
      toCity: [''],
      pickUpBranch: [''],
      dropBranch: ['']
    });
  }
  getTodayDateString() {
    const today = new Date();
    const day = ('0' + today.getDate()).slice(-2);
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const year = today.getFullYear();
    return `${year}-${month}-${day}`; // Ã¢Å“â€ HTML date input format
  }

  ngOnInit() {
    // Fetch cities
    this.api.GetCities().subscribe(res => {
      this.citydata = res;
    });
    // Fetch branches
    this.api.GetBranch().subscribe(res => {
      this.branchdata = res;
    });
    // Fetch vehicles
    this.api.VehicleData().subscribe(res => {
      this.allgetvechicle = res;
    });
    this.getProfileData();
  }
  // LuaggageReport() {
  //   this.payload = {
  //     fromDate: this.form.value.fromDate,
  //     toDate: this.form.value.toDate,
  //     fromCity: this.form.value.fromCity,
  //     toCity: this.form.value.toCity,
  //     pickUpBranch: this.form.value.pickUpBranch,
  //     dropBranch: this.form.value.dropBranch,
  //   };
  //   console.log("payload:", this.payload);
  //   this.api.ParcelIncomingReport(this.payload).subscribe(
  //     (res: any) => {
  //       this.reportData = res.data;
  //       console.log('Luggage Report:', this.reportData);
  //       const  ddsts = res.data
  //       const finalData = {
  //         ...this.reportData,
  //         fromDate: this.payload.fromDate,
  //         toDate: this.payload.toDate
  //       };
  //       // Save to localStorage
  //       // localStorage.setItem('incomingReportData', JSON.stringify(finalData));
  //       // // Open new tab
  //       // window.open('/parcelincomingreport', '_blank');
  //       localStorage.setItem('incomingReportData', JSON.stringify(finalData));
  //       const baseUrl = window.location.origin;
  //       const parcelincomingreportUrl = `${baseUrl}/parcelincomingreport`;
  //       window.open(parcelincomingreportUrl, '_blank');
  //     },
  //     (error) => {
  //       console.error('API Error:', error);
  //     }
  //   );
  // }
  LuaggageReport() {
    this.payload = {
      fromDate: this.form.value.fromDate,
      toDate: this.form.value.toDate,
      fromCity: this.form.value.fromCity,
      toCity: this.form.value.toCity,
      pickUpBranch: this.form.value.pickUpBranch,
      dropBranch: this.form.value.dropBranch
    };
    this.api.ParcelIncomingReport(this.payload).subscribe(res => {
      this.reportData = res.data;
      const finalData = {
        data: this.reportData,
        fromDate: this.payload.fromDate,
        toDate: this.payload.toDate
      };
      localStorage.setItem('incomingReportData', JSON.stringify(finalData));
      const baseUrl = window.location.origin;
      const parcelincomingreportUrl = `${baseUrl}/parcelincomingreport`;
      window.open(parcelincomingreportUrl, '_blank');
    }, error => {
      console.error('API Error:', error);
    });
  }
  getProfileData() {
    this.api.GetProfileData().subscribe(res => {
      this.pfdata = res;
    });
  }
  ngAfterViewInit() {
    setTimeout(() => {
      // From City
      $(this.selectElem.nativeElement).select2();
      $(this.selectElem.nativeElement).val('all').trigger('change'); // Ã¢Å“â€¦ force default
      $(this.selectElem.nativeElement).on('select2:select', event => {
        const selectedCity = event.params.data.id;
        this.form.patchValue({
          fromCity: selectedCity
        });
        this.onFromcitySelect({
          target: {
            value: selectedCity
          }
        });
      });
      // Pickup Branch
      $(this.pickupbranch.nativeElement).select2();
      $(this.pickupbranch.nativeElement).val('all').trigger('change'); // Ã¢Å“â€¦
      $(this.pickupbranch.nativeElement).on('select2:select', event => {
        const selectedBranch = event.params.data.id;
        this.form.patchValue({
          pickUpBranch: selectedBranch
        });
        this.onPickupBranchSelect({
          target: {
            value: selectedBranch
          }
        });
      });
      // To City
      $(this.selectElem2.nativeElement).select2();
      $(this.selectElem2.nativeElement).val('all').trigger('change'); // Ã¢Å“â€¦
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
      // Drop Branch
      $(this.droupbranch.nativeElement).select2();
      $(this.droupbranch.nativeElement).val('all').trigger('change'); // Ã¢Å“â€¦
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
  onFromcitySelect(event) {
    const cityName = event.target.value;
    if (cityName) {
      this.api.GetBranchbyCity(cityName).subscribe(res => {
        this.pdata = res;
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
      }, error => {
        console.error('Error fetching branches:', error);
      });
    } else {
      this.tbcdata = [];
    }
  }
  static {
    this.ɵfac = function ParcelIncomingLuggagesReportComponent_Factory(t) {
      return new (t || ParcelIncomingLuggagesReportComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_2__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: ParcelIncomingLuggagesReportComponent,
      selectors: [["app-parcel-incoming-luggages-report"]],
      viewQuery: function ParcelIncomingLuggagesReportComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c1, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c2, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵviewQuery"](_c3, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.selectElem = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.pickupbranch = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.selectElem2 = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵloadQuery"]()) && (ctx.droupbranch = _t.first);
        }
      },
      hostAttrs: [1, "reports-page"],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
      decls: 55,
      vars: 11,
      consts: [[1, "reports-shell"], [1, "text-center", "fw-bold", "text-danger"], [1, "card", "container", 2, "border", "2px solid #ccc", "border-radius", "5px", "background-color", "#fff"], [1, "rounded", "p-4"], [3, "formGroup"], [1, "row", "mb-2"], [1, "col-md-6"], [1, "form-label"], ["type", "date", "formControlName", "fromDate", 1, "form-control", "form-select-sm"], ["class", "text-danger", 4, "ngIf"], ["type", "date", "formControlName", "toDate", 1, "form-control", "form-select-sm"], [1, "form-label", "form-after"], ["formControlName", "fromCity", 1, "form-select", "form-select-sm"], ["selectElem", ""], ["value", "all", "selected", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "toCity", 1, "form-select", "form-select-sm", 3, "routeOrigin"], ["selectElem2", ""], ["formControlName", "pickUpBranch", 1, "form-select", "form-select-sm"], ["pickupbranch", ""], ["formControlName", "dropBranch", 1, "form-select", "form-select-sm"], ["droupbranch", ""], [1, "d-grid", "gap-2", "col-2", "mx-auto", "mt-4"], ["type", "button", 1, "btn", "btn-success", "w-100", 3, "click"], [1, "text-danger"], [3, "value"]],
      template: function ParcelIncomingLuggagesReportComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "main", 0)(2, "h5", 1)(3, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, " Parcel Incoming Luggages Report ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "div", 2)(6, "div", 3)(7, "form", 4)(8, "div", 5)(9, "div", 6)(10, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "From Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](12, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](13, ParcelIncomingLuggagesReportComponent_div_13_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](14, "div", 6)(15, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](16, "To Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](17, "input", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](18, ParcelIncomingLuggagesReportComponent_div_18_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](19, "div", 6)(20, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](21, "From City");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](22, "select", 12, 13)(24, "option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](25, " All From City");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](26, ParcelIncomingLuggagesReportComponent_option_26_Template, 2, 2, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "div", 6)(28, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](29, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](30, "select", 16, 17)(32, "option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](33, " All To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](34, ParcelIncomingLuggagesReportComponent_option_34_Template, 2, 2, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipe"](35, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](36, "div", 6)(37, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](38, "Pickup Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](39, "select", 18, 19)(41, "option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](42, " All From Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](43, ParcelIncomingLuggagesReportComponent_option_43_Template, 2, 2, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](44, "div", 6)(45, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](46, "Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](47, "select", 20, 21)(49, "option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](50, " All To Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](51, ParcelIncomingLuggagesReportComponent_option_51_Template, 2, 2, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](52, "div", 22)(53, "button", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("click", function ParcelIncomingLuggagesReportComponent_Template_button_click_53_listener() {
            return ctx.LuaggageReport();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](54, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()()()();
        }
        if (rf & 2) {
          let tmp_1_0;
          let tmp_2_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ((tmp_1_0 = ctx.form.get("fromDate")) == null ? null : tmp_1_0.invalid) && ((tmp_1_0 = ctx.form.get("fromDate")) == null ? null : tmp_1_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ((tmp_2_0 = ctx.form.get("toDate")) == null ? null : tmp_2_0.invalid) && ((tmp_2_0 = ctx.form.get("toDate")) == null ? null : tmp_2_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.citydata);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("routeOrigin", ctx.form.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵpipeBind2"](35, 8, ctx.citydata, ctx.form.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.pdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.OtherRouteCitiesPipe, _angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent],
      styles: ["/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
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
//# sourceMappingURL=src_app_Branch_Reports_parcel-incoming-luggages-report_parcel-incoming-luggages-report_component_ts.js.map