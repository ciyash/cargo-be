"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_empolyee_Reports_dashboard-report_dashboard-report_component_ts"],{

/***/ 2371:
/*!*********************************************************************************!*\
  !*** ./src/app/empolyee/Reports/dashboard-report/dashboard-report.component.ts ***!
  \*********************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   DashboardReportComponent: () => (/* binding */ DashboardReportComponent)
/* harmony export */ });
/* harmony import */ var src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../shared/route-cities.module */ 36805);
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../../USER/header/header.component */ 36986);
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ngx-toastr */ 54285);












const _c0 = ["selectElem2"];
const _c1 = ["droupbranch"];
const _c2 = ["summarytocity"];
const _c3 = ["summarydroup"];
const _c4 = ["canceltocity"];
const _c5 = ["allparcelcity"];
const _c6 = ["allparceltocity"];
const _c7 = ["reportcity"];
const _c8 = ["reportdroup"];
const _c9 = ["vechile"];
function DashboardReportComponent_div_14_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " From Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_div_19_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " To Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_option_31_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row1_r35 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row1_r35.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](row1_r35.cityName);
  }
}
function DashboardReportComponent_div_82_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " Start Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_div_87_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " End Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_option_99_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r36 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row_r36.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](row_r36.cityName);
  }
}
function DashboardReportComponent_option_113_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row1_r37 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row1_r37.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row1_r37.name, " ");
  }
}
function DashboardReportComponent_option_139_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row2_r38 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row2_r38.vehicleNo);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](row2_r38.vehicleNo);
  }
}
function DashboardReportComponent_div_155_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " From Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_div_160_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " To Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_option_172_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row2_r39 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row2_r39.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](row2_r39.cityName);
  }
}
function DashboardReportComponent_div_189_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " From Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_div_194_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " To Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_option_206_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row2_r40 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row2_r40.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](row2_r40.cityName);
  }
}
function DashboardReportComponent_div_239_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " From Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_div_244_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " To Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_option_256_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r41 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row_r41.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](row_r41.cityName);
  }
}
function DashboardReportComponent_option_270_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row1_r42 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row1_r42.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row1_r42.name, " ");
  }
}
function DashboardReportComponent_div_286_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " From Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_div_291_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " To Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_div_360_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 87);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " From Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_div_365_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 85);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1, " To Date is required ");
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
}
function DashboardReportComponent_option_377_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row_r43 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row_r43.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](row_r43.cityName);
  }
}
function DashboardReportComponent_option_391_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 86);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const row1_r44 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", row1_r44.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", row1_r44.name, " ");
  }
}
function DashboardReportComponent_div_396_div_1_Template(rf, ctx) {
  if (rf & 1) {
    const _r48 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 90);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function DashboardReportComponent_div_396_div_1_Template_div_click_0_listener() {
      const restoredCtx = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵrestoreView"](_r48);
      const user_r46 = restoredCtx.$implicit;
      const ctx_r47 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"](2);
      return _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵresetView"](ctx_r47.selectUser(user_r46.name));
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const user_r46 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate1"](" ", user_r46.name, " ");
  }
}
function DashboardReportComponent_div_396_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "div", 88);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](1, DashboardReportComponent_div_396_div_1_Template, 2, 1, "div", 89);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r34 = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx_r34.searchResults);
  }
}
class DashboardReportComponent {
  constructor(api, fb, toast, ngZone, cdRef) {
    this.api = api;
    this.fb = fb;
    this.toast = toast;
    this.ngZone = ngZone;
    this.cdRef = cdRef;
    this.searchResults = []; // To store search results
    this.data = [];
    // Parcel Booking Report
    this.form = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      fromCity: [''],
      toCity: [''],
      bookingStatus: [''],
      bookingType: ['']
    });
    // All Parcel Booking Report
    this.form1 = this.fb.group({
      startDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      endDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      fromCity: [''],
      toCity: [''],
      pickUpBranch: [''],
      dropBranch: [''],
      bookingStatus: [''],
      vehicalNumber: ['']
    });
    // Parcel Booking Report With Serial No
    this.form2 = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      fromCity: [''],
      toCity: ['']
    });
    // Parcel Cancel Report
    this.form7 = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      fromCity: [''],
      toCity: [''],
      bookingType: ['']
    });
    // Parcel Booking Summary Report
    this.form6 = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      fromCity: [''],
      toCity: [''],
      pickUpBranch: [''],
      dropBranch: ['']
    });
    // mobile
    this.form4 = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      mobile: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      reportType: ['ALL', _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      bookingType: [''],
      bookingStatus: ['']
    });
    // Regular Customer Booking
    this.form5 = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      toDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_5__.Validators.required],
      fromCity: [''],
      toCity: [''],
      pickUpBranch: [''],
      dropBranch: [''],
      name: ['']
    });
  }
  ngOnInit() {
    this.getProfileData();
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
  }
  getTodayDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    return `${year}-${month}-${day}`; // yyyy-MM-dd
  }

  ngAfterViewInit() {
    setTimeout(() => {
      const initializeSelect2 = (element, form, controlName, callback) => {
        $(element.nativeElement).select2();
        // Set Select2 initial value from form control
        const initialValue = form.get(controlName)?.value ?? '';
        $(element.nativeElement).val(initialValue).trigger('change.select2');
        // Update form control when Select2 changes
        $(element.nativeElement).on('change', event => {
          const value = $(event.target).val();
          // Run inside Angular zone for proper change detection
          this.ngZone.run(() => {
            form.get(controlName)?.setValue(value);
            form.get(controlName)?.markAsDirty();
            this.cdRef.detectChanges();
            if (callback) callback(value);
          });
        });
      };
      initializeSelect2(this.allparceltocity, this.form, 'toCity', () => {
        if (this.form.value.fromCity && this.form.value.toCity) {}
      });
      initializeSelect2(this.reportcity, this.form1, 'toCity', val => this.onTocitySelect({
        target: {
          value: val
        }
      }));
      initializeSelect2(this.reportdroup, this.form1, 'dropBranch');
      initializeSelect2(this.vechile, this.form1, 'vehicalNumber');
      initializeSelect2(this.allparcelcity, this.form2, 'toCity', () => {
        if (this.form.value.fromCity && this.form2.value.toCity) {
          this.parcelbookingserieno();
        }
      });
      initializeSelect2(this.canceltocity, this.form7, 'toCity');
      initializeSelect2(this.summarytocity, this.form6, 'toCity', val => this.onTocitySelect({
        target: {
          value: val
        }
      }));
      initializeSelect2(this.summarydroup, this.form6, 'dropBranch');
      initializeSelect2(this.selectElem2, this.form5, 'toCity', val => this.onTocitySelect({
        target: {
          value: val
        }
      }));
      initializeSelect2(this.droupbranch, this.form5, 'dropBranch');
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
  // PARCEL BOOKING REPORT
  parcelbooking() {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      this.toast.error('Please fill all required fields');
      return;
    }
    const payload = {
      fromDate: this.form.value.fromDate,
      toDate: this.form.value.toDate,
      fromCity: this.form.value.fromCity,
      toCity: this.form.value.toCity,
      bookingStatus: this.form.value.bookingStatus,
      bookingType: this.form.value.bookingType
    };
    this.api.ParcelBookingReport(payload).subscribe({
      next: response => {
        const finalData = {
          ...response,
          fromDate: this.form.value.fromDate,
          toDate: this.form.value.toDate
        };
        // Save data in localStorage with a unique key
        const key = 'parcelReportData';
        localStorage.setItem(key, JSON.stringify(finalData));
        // Open the reports route in a new tab
        window.open(`/reports`, '_blank');
      },
      error: error => {
        console.error('Parcel loading failed:', error);
        this.toast.error('Parcel Loading Failed. Please try again.');
      }
    });
  }
  AllParcelBooking() {
    const payload1 = {
      startDate: this.form1.value.startDate,
      endDate: this.form1.value.endDate,
      fromCity: this.form1.value.fromCity,
      toCity: this.form1.value.toCity,
      pickUpBranch: this.form1.value.pickUpBranch,
      dropBranch: this.form1.value.dropBranch,
      bookingStatus: this.form1.value.bookingStatus,
      vehicalNumber: this.form1.value.vehicalNumber || null
    };
    this.api.AllParcelBookingReport(payload1).subscribe({
      next: response => {
        this.toast.success(response?.message || 'Success');
        const finalData1 = {
          ...response,
          startDate: this.form1.value.startDate,
          endDate: this.form1.value.endDate
        };
        // Save data to localStorage
        localStorage.setItem('allParcelBookingData', JSON.stringify(finalData1));
        // Open new tab and load the route
        window.open('/allpercelbooking', '_blank');
      },
      error: error => {
        console.error('Parcel loading failed:', error);
        this.toast.error('Parcel Loading Failed. Please try again.');
      }
    });
  }
  // Parcel Booking Report With Serial No
  parcelbookingserieno() {
    if (this.form2.invalid) {
      this.form2.markAllAsTouched();
      this.toast.error('Please fill all required fields');
      return;
    }
    const payload2 = {
      fromDate: this.form2.value.fromDate,
      toDate: this.form2.value.toDate,
      fromCity: this.form2.value.fromCity,
      toCity: this.form2.value.toCity
    };
    this.api.ParcelReportSno(payload2).subscribe({
      next: response => {
        this.seriesdata = response;
        const finalData11 = {
          ...response,
          fromDate: this.form2.value.fromDate,
          toDate: this.form2.value.toDate
        };
        // Save data to localStorage
        localStorage.setItem('bookingSerialData', JSON.stringify(finalData11));
        // Open /bookingserial in a new tab
        window.open('/bookingserial', '_blank');
      },
      error: error => {
        console.error('Parcel Serial No Report loading failed:', error);
        this.toast.error('Parcel Serial No Report Loading Failed. Please try again.');
      }
    });
  }
  // Parcel Cancel Report
  cancelReport() {
    const payload6 = {
      fromDate: this.form7.value.fromDate,
      toDate: this.form7.value.toDate,
      fromCity: this.form7.value.fromCity,
      toCity: this.form7.value.toCity,
      bookingType: this.form7.value.bookingType
    };
    this.api.ParcelCancelReport(payload6).subscribe({
      next: response => {
        const finalData = {
          ...response,
          fromDate: payload6.fromDate,
          toDate: payload6.toDate
        };
        // Save data to localStorage
        localStorage.setItem('cancelReportData', JSON.stringify(finalData));
        // Ã¢Å“â€¦ Show success toast
        this.toast.success('Cancel Report generated successfully!');
        // Open new tab
        window.open('/cancelreport', '_blank');
      },
      error: error => {
        console.error('Cancel Report Loading Failed:', error);
        // Ã¢ÂÅ’ Show error toast
        this.toast.error('Cancel Report loading failed. Please try again.');
      }
    });
  }
  BookingSummeryReport() {
    const payload5 = {
      fromDate: this.form6.value.fromDate,
      toDate: this.form6.value.toDate,
      fromCity: this.form6.value.fromCity,
      toCity: this.form6.value.toCity,
      pickUpBranch: this.form6.value.pickUpBranch,
      dropBranch: this.form6.value.dropBranch
    };
    this.api.ParcelBookingSummeryReport(payload5).subscribe({
      next: response => {
        this.summaryData = response;
        const successMessage = response.message || 'Booking summary report loaded successfully!';
        this.toast.success(successMessage);
        const finalData9 = {
          ...response,
          fromDate: this.form6.value.fromDate,
          toDate: this.form6.value.toDate
        };
        // Ã¢Å“â€¦ Store in localStorage
        localStorage.setItem('bookingSummaryData', JSON.stringify(finalData9));
        // Ã¢Å“â€¦ Open new tab
        window.open('/bookingsummary', '_blank');
      },
      error: error => {
        const errorMessage = error.error?.message || error.message || 'Parcel Summary Report Loading Failed. Please try again.';
        this.toast.error(errorMessage);
      }
    });
  }
  //  mobile report
  parcelbookingsmobile() {
    if (this.form4.invalid) {
      this.form4.markAllAsTouched();
      this.toast.error('Please enter mobile');
      return;
    }
    const payload3 = {
      fromDate: this.form4.value.fromDate,
      toDate: this.form4.value.toDate,
      mobile: this.form4.value.mobile,
      reportType: this.form4.value.reportType,
      bookingType: this.form4.value.bookingType,
      bookingStatus: this.form4.value.bookingStatus
    };
    this.api.ParcelBookingMobileNumber(payload3).subscribe({
      next: response => {
        this.mobiledata = response;
        const successMessage = response?.message || 'Parcel Booking Report loaded successfully';
        this.toast.success(successMessage);
        const finalData5 = {
          ...response,
          fromDate: this.form4.value.fromDate,
          toDate: this.form4.value.toDate
        };
        // Ã¢Å“â€¦ Store the data temporarily in localStorage
        localStorage.setItem('mobileBookingData', JSON.stringify(finalData5));
        // Ã¢Å“â€¦ Open new tab with route
        window.open('/bookingmobile', '_blank');
      },
      error: error => {
        console.error('Parcel Mobile Report loading failed:', error);
        const errorMessage = error?.error?.message || error?.message || 'Parcel Mobile Report loading failed. Please try again.';
        this.toast.error(errorMessage);
      }
    });
  }
  // regular customer
  bookingCustomer() {
    if (this.form5.invalid) {
      this.toast.error('Please fill all required fields.');
      this.form5.markAllAsTouched();
      return;
    }
    const payload4 = {
      fromDate: this.form5.value.fromDate,
      name: this.form5.value.name,
      toDate: this.form5.value.toDate,
      fromCity: this.form5.value.fromCity,
      toCity: this.form5.value.toCity,
      pickUpBranch: this.form5.value.pickUpBranch,
      dropBranch: this.form5.value.dropBranch
    };
    this.api.ParcelBookingRegularCustomer(payload4).subscribe({
      next: response => {
        this.customerdata = response;
        const successMessage = response.message || 'Customer report loaded successfully!';
        this.toast.success(successMessage);
        const finalData2 = {
          ...response,
          fromDate: this.form5.value.fromDate,
          toDate: this.form5.value.toDate
        };
        localStorage.setItem('regularCustomerData', JSON.stringify(finalData2));
        window.open('/regularcustmer', '_blank');
      },
      error: error => {
        console.error('Customer Report loading failed:', error);
        const errorMessage = error.error?.message || error.message || 'Customer Report Loading Failed. Please try again.';
        this.toast.error(errorMessage);
      }
    });
  }
  searchUser() {
    const searchTerm = this.form5.get('name')?.value?.trim();
    if (searchTerm && searchTerm.length >= 2) {
      this.api.searchUser(searchTerm).subscribe(res => {
        this.searchResults = res;
      }, err => {
        console.error('Search Error:', err);
        this.searchResults = [];
      });
    } else {
      this.searchResults = [];
    }
  }
  selectUser(name) {
    this.form5.get('name')?.setValue(name); // Set the selected name in the input
    this.searchResults = []; // Clear the search result list
  }
  // getProfileData() {
  //   this.api.GetProfileData().subscribe((res: any) => {
  //     console.log('profile', res);
  //     this.ffdata = res.branchId;
  //     this.citydata = res;
  //     this.pfdata = res.branchId.city;
  //     this.profileData = res;
  //     console.log("profileData:", this.profileData);
  //     // parcelnbooking
  //       this.form.patchValue({
  //       fromCity: this.pfdata || '',
  //     });
  //     // all parcel boking
  //     this.form1.patchValue({
  //       fromCity: this.pfdata || '',
  //       pickUpBranch: this.ffdata?.branchUniqueId || ''
  //     });
  //     // serial no
  //     this.form2.patchValue({
  //       fromCity: this.pfdata || '',
  //     });
  //     this.form7.patchValue({
  //       fromCity: this.pfdata || '',
  //     });
  //     this.form6.patchValue({
  //       fromCity: this.pfdata || '',
  //       pickUpBranch: this.ffdata?.branchUniqueId || ''
  //     });
  //     this.form5.patchValue({
  //       fromCity: this.pfdata || '',
  //       pickUpBranch: this.ffdata?.branchUniqueId || ''
  //     });
  //   });
  // }
  getProfileData() {
    this.api.GetProfileData().subscribe(res => {
      this.ffdata = res.branchId;
      this.pfdata = res.branchId.city;
      this.profileData = res;
      // Update form controls with profile data
      this.form.patchValue({
        fromCity: this.pfdata || '',
        pickUpBranch: this.ffdata?.branchUniqueId || '' // Set pickUpBranch to branchUniqueId
      });

      this.form1.patchValue({
        fromCity: this.pfdata || '',
        pickUpBranch: this.ffdata?.branchUniqueId || '' // Set pickUpBranch to branchUniqueId
      });

      this.form2.patchValue({
        fromCity: this.pfdata || '' // Set fromCity to the city from branchId
      });

      this.form7.patchValue({
        fromCity: this.pfdata || '' // Set fromCity to the city from branchId
      });

      this.form6.patchValue({
        fromCity: this.pfdata || '',
        pickUpBranch: this.ffdata?.branchUniqueId || '' // Set pickUpBranch to branchUniqueId
      });

      this.form5.patchValue({
        fromCity: this.pfdata || '',
        pickUpBranch: this.ffdata?.branchUniqueId || '' // Set pickUpBranch to branchUniqueId
      });
      // Fetch service charges after setting fromCity
    });
  }

  static {
    this.ɵfac = function DashboardReportComponent_Factory(t) {
      return new (t || DashboardReportComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_6__.ToastrService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.NgZone), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_core__WEBPACK_IMPORTED_MODULE_4__.ChangeDetectorRef));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: DashboardReportComponent,
      selectors: [["app-dashboard-report"]],
      viewQuery: function DashboardReportComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c1, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c2, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c3, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c4, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c5, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c6, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c7, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c8, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵviewQuery"](_c9, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.selectElem2 = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.droupbranch = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.summarytocity = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.summarydroup = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.canceltocity = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.allparcelcity = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.allparceltocity = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.reportcity = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.reportdroup = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵloadQuery"]()) && (ctx.vechile = _t.first);
        }
      },
      hostAttrs: [1, "reports-page"],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵStandaloneFeature"]],
      decls: 401,
      vars: 60,
      consts: [[1, "reports-shell"], [1, "container"], [1, "text-center", "fw-bold", "text-danger"], [1, "border", "p-5", 2, "margin-top", "2rem"], ["novalidate", "", 3, "formGroup"], [1, "row", "mb-3", "mt-4"], [1, "col-md-3"], [1, "form-label"], ["type", "date", "formControlName", "fromDate", 1, "form-control"], ["class", "text-danger", 4, "ngIf"], ["type", "date", "formControlName", "toDate", 1, "form-control"], [1, "form-label", "form-after"], ["type", "text", "formControlName", "fromCity", "readonly", "", 1, "form-control"], ["formControlName", "toCity", 1, "form-select", "form-select-sm", 3, "routeOrigin"], ["allparceltocity", ""], ["value", "", "selected", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "bookingStatus", 1, "form-select"], ["value", "0"], ["value", "1"], ["value", "2"], ["value", "3"], ["value", "4"], ["value", "5"], ["formControlName", "bookingType", 1, "form-select"], ["value", "paid"], ["value", "toPay"], ["value", "credit"], ["value", "CLR"], ["value", "freeSample"], [1, "col-md-2", "mt-2", "d-flex", "align-items-end", "text-center"], ["type", "button", 1, "btn", "btn-success", "w-100", 3, "disabled", "click"], [1, "mt-5", "pb-4"], [1, "container", "mt-1", "pb-4"], [1, "rounded", "p-4", 2, "margin-top", "2rem"], [3, "formGroup"], [1, "row", "mb-3"], [1, "col-md-6"], ["type", "date", "formControlName", "startDate", 1, "form-control"], ["type", "date", "formControlName", "endDate", 1, "form-control"], [1, "form-label", "small"], ["reportcity", ""], ["type", "text", "readonly", "", 1, "form-control", 3, "value"], ["type", "hidden", "formControlName", "pickUpBranch"], ["formControlName", "dropBranch", 1, "form-select", "form-select-sm"], ["reportdroup", ""], ["formControlName", "vehicalNumber", 1, "form-select"], ["vechile", ""], [1, "d-grid", "gap-2", "col-2", "mx-auto", "mt-4"], ["type", "button", 1, "btn", "btn-success", "w-100", 3, "click"], [1, "mt-5"], [1, "rounded", "p-4", 2, "margin-top", "1rem"], [1, "row"], ["allparcelcity", ""], [1, "container", "mt-1"], [1, "row", "mb-2"], ["canceltocity", ""], ["value", "FOC"], ["summarytocity", ""], ["summarydroup", ""], [1, "col-md-6", "mb-3"], ["type", "date", "formControlName", "fromDate", 1, "form-control", "form-control-sm"], ["type", "date", "formControlName", "toDate", 1, "form-control", "form-control-sm"], ["type", "text", "placeholder", "Enter Sender Mobile", "formControlName", "mobile", "domesticPhone", "", 1, "form-control", "form-control-sm"], [1, "col-md-6", "mt-2", "d-flex", "align-items-center"], [1, "me-3", "fw-semibold", "small"], [1, "form-check", "form-check-inline"], ["type", "radio", "name", "reportType", "id", "reportAll", "value", "ALL", "checked", "", 1, "form-check-input"], ["for", "reportAll", 1, "form-check-label"], ["type", "radio", "name", "reportType", "formControlName", "reportType", "id", "reportSender", "value", "Sender", 1, "form-check-input"], ["for", "reportSender", 1, "form-check-label"], ["type", "radio", "name", "reportType", "formControlName", "reportType", "id", "reportReceiver", "value", "Receiver", 1, "form-check-input"], ["for", "reportReceiver", 1, "form-check-label"], ["formControlName", "bookingType", 1, "form-select", "form-select-sm"], ["value", ""], ["formControlName", "bookingStatus", 1, "form-select", "form-select-sm"], [1, "col-12", "text-center", "mt-3"], ["type", "button", 1, "btn", "btn-success", "px-5", 3, "click"], [1, "col-md-6", "mb-1"], ["class", "text-danger small mt-1", 4, "ngIf"], ["selectElem2", ""], ["droupbranch", ""], [1, "col-md-6", "position-relative"], ["type", "text", "placeholder", "Enter name", "formControlName", "name", 1, "form-control", "form-control-sm", 3, "input"], ["class", "position-absolute w-100 mt-1 border rounded bg-white z-3", "style", "max-height: 160px; overflow-y: auto;", 4, "ngIf"], [1, "text-danger"], [3, "value"], [1, "text-danger", "small", "mt-1"], [1, "position-absolute", "w-100", "mt-1", "border", "rounded", "bg-white", "z-3", 2, "max-height", "160px", "overflow-y", "auto"], ["class", "p-2 border-bottom hover-bg", 3, "click", 4, "ngFor", "ngForOf"], [1, "p-2", "border-bottom", "hover-bg", 3, "click"]],
      template: function DashboardReportComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](1, "main", 0)(2, "div")(3, "div", 1)(4, "h5", 2)(5, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](6, "PARCEL BOOKING REPORT");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](7, "div", 3)(8, "form", 4)(9, "div", 5)(10, "div", 6)(11, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](12, "From Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](13, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](14, DashboardReportComponent_div_14_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](15, "div", 6)(16, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](17, "To Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](18, "input", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](19, DashboardReportComponent_div_19_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](20, "div", 6)(21, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](22, "From City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](23, "input", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](24, "div", 6)(25, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](26, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](27, "select", 13, 14)(29, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](30, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](31, DashboardReportComponent_option_31_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](32, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](33, "div", 6)(34, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](35, "Booking Status");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](36, "select", 17)(37, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](38, "Booking Status");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](39, "option", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](40, "Booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](41, "option", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](42, "Loading");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](43, "option", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](44, "Unloading");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](45, "option", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](46, "Missing");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](47, "option", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](48, "Delivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](49, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](50, "Cancel");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](51, "div", 6)(52, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](53, "Booking Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](54, "select", 24)(55, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](56, "Select Booking Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](57, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](58, "Paid");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](59, "option", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](60, "To Pay");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](61, "option", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](62, "Credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](63, "option", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](64, "CLR");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](65, "option", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](66, "Free Sample");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](67, "div", 30)(68, "button", 31);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function DashboardReportComponent_Template_button_click_68_listener() {
            return ctx.parcelbooking();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](69, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](70, "hr", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](71, "div", 33)(72, "h5", 2)(73, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](74, "All Parcel Booking Report");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](75, "div", 34)(76, "form", 35)(77, "div", 36)(78, "div", 37)(79, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](80, "Start Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](81, "input", 38);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](82, DashboardReportComponent_div_82_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](83, "div", 37)(84, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](85, "End Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](86, "input", 39);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](87, DashboardReportComponent_div_87_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](88, "div", 37)(89, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](90, "From City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](91, "input", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](92, "div", 37)(93, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](94, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](95, "select", 13, 41)(97, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](98, " Select City ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](99, DashboardReportComponent_option_99_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](100, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](101, "div", 37)(102, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](103, "Branch Name:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](104, "input", 42)(105, "input", 43);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](106, "div", 37)(107, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](108, "Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](109, "select", 44, 45)(111, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](112, "Select Branch ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](113, DashboardReportComponent_option_113_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](114, "div", 37)(115, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](116, "Booking Status");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](117, "select", 17)(118, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](119, "Booking Status");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](120, "option", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](121, "Booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](122, "option", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](123, "Loading");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](124, "option", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](125, "Unloading");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](126, "option", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](127, "Missing");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](128, "option", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](129, "Delivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](130, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](131, "Cancel");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](132, "div", 37)(133, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](134, "Vehicle Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](135, "select", 46, 47)(137, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](138, "Vehicle Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](139, DashboardReportComponent_option_139_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](140, "div", 48)(141, "button", 49);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function DashboardReportComponent_Template_button_click_141_listener() {
            return ctx.AllParcelBooking();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](142, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](143, "hr", 50);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](144, "div", 1)(145, "h5", 2)(146, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](147, "Parcel Booking Report With Serial No");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](148, "div", 51)(149, "form", 35)(150, "div", 52)(151, "div", 37)(152, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](153, "From Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](154, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](155, DashboardReportComponent_div_155_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](156, "div", 37)(157, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](158, "To Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](159, "input", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](160, DashboardReportComponent_div_160_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](161, "div", 37)(162, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](163, "From City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](164, "input", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](165, "div", 37)(166, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](167, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](168, "select", 13, 53)(170, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](171, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](172, DashboardReportComponent_option_172_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](173, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](174, "div", 48)(175, "button", 49);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function DashboardReportComponent_Template_button_click_175_listener() {
            return ctx.parcelbookingserieno();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](176, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](177, "hr", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](178, "div", 54)(179, "h5", 2)(180, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](181, "Parcel Cancel Report");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](182, "div", 51)(183, "form", 35)(184, "div", 55)(185, "div", 37)(186, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](187, "From Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](188, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](189, DashboardReportComponent_div_189_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](190, "div", 37)(191, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](192, "To Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](193, "input", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](194, DashboardReportComponent_div_194_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](195, "div", 37)(196, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](197, "From City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](198, "input", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](199, "div", 37)(200, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](201, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](202, "select", 13, 56)(204, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](205, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](206, DashboardReportComponent_option_206_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](207, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](208, "div", 37)(209, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](210, "Booking Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](211, "select", 24)(212, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](213, "Booking Status");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](214, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](215, "paid");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](216, "option", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](217, "toPay");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](218, "option", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](219, "credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](220, "option", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](221, "CLR");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](222, "option", 57);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](223, "FOC");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](224, "div", 48)(225, "button", 49);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function DashboardReportComponent_Template_button_click_225_listener() {
            return ctx.cancelReport();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](226, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](227, "hr", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](228, "div", 54)(229, "h5", 2)(230, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](231, "Parcel Booking Summary Report");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](232, "div", 51)(233, "form", 35)(234, "div", 55)(235, "div", 37)(236, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](237, "From Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](238, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](239, DashboardReportComponent_div_239_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](240, "div", 37)(241, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](242, "To Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](243, "input", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](244, DashboardReportComponent_div_244_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](245, "div", 37)(246, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](247, "From City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](248, "input", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](249, "div", 37)(250, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](251, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](252, "select", 13, 58)(254, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](255, " Select City ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](256, DashboardReportComponent_option_256_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](257, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](258, "div", 37)(259, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](260, "Branch Name:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](261, "input", 42)(262, "input", 43);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](263, "div", 37)(264, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](265, "Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](266, "select", 44, 59)(268, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](269, "Select Branch ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](270, DashboardReportComponent_option_270_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](271, "div", 48)(272, "button", 49);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function DashboardReportComponent_Template_button_click_272_listener() {
            return ctx.BookingSummeryReport();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](273, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](274, "hr", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](275, "div", 54)(276, "h5", 2)(277, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](278, "Parcel Booking Details On Mobile Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](279, "div", 51)(280, "form", 35)(281, "div", 55)(282, "div", 60)(283, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](284, "From Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](285, "input", 61);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](286, DashboardReportComponent_div_286_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](287, "div", 60)(288, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](289, "To Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](290, "input", 62);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](291, DashboardReportComponent_div_291_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](292, "div", 60)(293, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](294, "Mobile Number");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](295, "input", 63);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](296, "div", 64)(297, "label", 65);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](298, "Report Type :");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](299, "div", 66);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](300, "input", 67);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](301, "label", 68);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](302, "ALL");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](303, "div", 66);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](304, "input", 69);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](305, "label", 70);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](306, "Sender Mobile");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](307, "div", 66);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](308, "input", 71);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](309, "label", 72);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](310, "Receiver Mobile");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](311, "div", 60)(312, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](313, "Booking Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](314, "select", 73)(315, "option", 74);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](316, "Select Booking Type");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](317, "option", 25);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](318, "Paid");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](319, "option", 26);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](320, "To Pay");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](321, "option", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](322, "Credit");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](323, "option", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](324, "CLR");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](325, "option", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](326, "Free Sample");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](327, "div", 60)(328, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](329, "Booking Status");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](330, "select", 75)(331, "option", 74);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](332, "Booking Status");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](333, "option", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](334, "Booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](335, "option", 19);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](336, "Loading");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](337, "option", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](338, "Unloading");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](339, "option", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](340, "Missing");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](341, "option", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](342, "Delivery");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](343, "option", 23);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](344, "Cancel");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](345, "div", 76)(346, "button", 77);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function DashboardReportComponent_Template_button_click_346_listener() {
            return ctx.parcelbookingsmobile();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](347, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](348, "hr", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](349, "div", 54)(350, "h5", 2)(351, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](352, "Regular Customer Booking");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](353, "div", 51)(354, "form", 35)(355, "div", 55)(356, "div", 78)(357, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](358, "From Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](359, "input", 61);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](360, DashboardReportComponent_div_360_Template, 2, 0, "div", 79);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](361, "div", 37)(362, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](363, "To Booking Date");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](364, "input", 62);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](365, DashboardReportComponent_div_365_Template, 2, 0, "div", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](366, "div", 37)(367, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](368, "From City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](369, "input", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](370, "div", 37)(371, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](372, "To City");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](373, "select", 13, 80)(375, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](376, " Select City ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](377, DashboardReportComponent_option_377_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](378, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](379, "div", 37)(380, "label", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](381, "Branch Name:");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](382, "input", 42)(383, "input", 43);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](384, "div", 37)(385, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](386, "Drop Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](387, "select", 44, 81)(389, "option", 15);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](390, "Select Branch ");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](391, DashboardReportComponent_option_391_Template, 2, 2, "option", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](392, "div", 82)(393, "label", 40);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](394, "Name");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](395, "input", 83);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("input", function DashboardReportComponent_Template_input_input_395_listener() {
            return ctx.searchUser();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](396, DashboardReportComponent_div_396_Template, 2, 1, "div", 84);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](397, "div", 48)(398, "button", 49);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function DashboardReportComponent_Template_button_click_398_listener() {
            return ctx.bookingCustomer();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](399, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](400, "hr", 32);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()()()()()();
        }
        if (rf & 2) {
          let tmp_1_0;
          let tmp_2_0;
          let tmp_7_0;
          let tmp_8_0;
          let tmp_15_0;
          let tmp_16_0;
          let tmp_20_0;
          let tmp_21_0;
          let tmp_25_0;
          let tmp_26_0;
          let tmp_32_0;
          let tmp_33_0;
          let tmp_35_0;
          let tmp_36_0;
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_1_0 = ctx.form.get("fromDate")) == null ? null : tmp_1_0.invalid) && ((tmp_1_0 = ctx.form.get("fromDate")) == null ? null : tmp_1_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_2_0 = ctx.form.get("toDate")) == null ? null : tmp_2_0.invalid) && ((tmp_2_0 = ctx.form.get("toDate")) == null ? null : tmp_2_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routeOrigin", ctx.form.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](32, 42, ctx.citydata, ctx.form.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](37);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("disabled", !ctx.form.valid);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form1);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_7_0 = ctx.form1.get("startDate")) == null ? null : tmp_7_0.invalid) && ((tmp_7_0 = ctx.form1.get("startDate")) == null ? null : tmp_7_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_8_0 = ctx.form1.get("endDate")) == null ? null : tmp_8_0.invalid) && ((tmp_8_0 = ctx.form1.get("endDate")) == null ? null : tmp_8_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routeOrigin", ctx.form1.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](100, 45, ctx.citydata, ctx.form1.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", (ctx.ffdata == null ? null : ctx.ffdata.name) || "");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](26);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.allgetvechicle);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_15_0 = ctx.form2.get("fromDate")) == null ? null : tmp_15_0.invalid) && ((tmp_15_0 = ctx.form2.get("fromDate")) == null ? null : tmp_15_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_16_0 = ctx.form2.get("toDate")) == null ? null : tmp_16_0.invalid) && ((tmp_16_0 = ctx.form2.get("toDate")) == null ? null : tmp_16_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routeOrigin", ctx.form2.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](173, 48, ctx.citydata, ctx.form2.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form7);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_20_0 = ctx.form7.get("fromDate")) == null ? null : tmp_20_0.invalid) && ((tmp_20_0 = ctx.form7.get("fromDate")) == null ? null : tmp_20_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_21_0 = ctx.form7.get("toDate")) == null ? null : tmp_21_0.invalid) && ((tmp_21_0 = ctx.form7.get("toDate")) == null ? null : tmp_21_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routeOrigin", ctx.form7.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](207, 51, ctx.citydata, ctx.form7.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](27);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_25_0 = ctx.form6.get("fromDate")) == null ? null : tmp_25_0.invalid) && ((tmp_25_0 = ctx.form6.get("fromDate")) == null ? null : tmp_25_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_26_0 = ctx.form6.get("toDate")) == null ? null : tmp_26_0.invalid) && ((tmp_26_0 = ctx.form6.get("toDate")) == null ? null : tmp_26_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routeOrigin", ctx.form6.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](257, 54, ctx.citydata, ctx.form6.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", (ctx.ffdata == null ? null : ctx.ffdata.name) || "");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](10);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_32_0 = ctx.form4.get("fromDate")) == null ? null : tmp_32_0.invalid) && ((tmp_32_0 = ctx.form4.get("fromDate")) == null ? null : tmp_32_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_33_0 = ctx.form4.get("toDate")) == null ? null : tmp_33_0.invalid) && ((tmp_33_0 = ctx.form4.get("toDate")) == null ? null : tmp_33_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](63);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("formGroup", ctx.form5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_35_0 = ctx.form5.get("fromDate")) == null ? null : tmp_35_0.invalid) && ((tmp_35_0 = ctx.form5.get("fromDate")) == null ? null : tmp_35_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ((tmp_36_0 = ctx.form5.get("toDate")) == null ? null : tmp_36_0.invalid) && ((tmp_36_0 = ctx.form5.get("toDate")) == null ? null : tmp_36_0.touched));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routeOrigin", ctx.form5.get("fromCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](4);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](378, 57, ctx.citydata, ctx.form5.value.fromCity));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", (ctx.ffdata == null ? null : ctx.ffdata.name) || "");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.tbcdata);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngIf", ctx.searchResults.length > 0);
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.OtherRouteCitiesPipe, _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_2__.DomesticPhoneDirective, _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.RadioControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_8__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent],
      styles: [".hover-bg[_ngcontent-%COMP%]:hover {\n  background-color: #f8f9fa;\n  cursor: pointer;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvZW1wb2x5ZWUvUmVwb3J0cy9kYXNoYm9hcmQtcmVwb3J0L2Rhc2hib2FyZC1yZXBvcnQuY29tcG9uZW50LnNjc3MiXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IkFBQUE7RUFDSSx5QkFBQTtFQUNBLGVBQUE7QUFDSiIsInNvdXJjZXNDb250ZW50IjpbIi5ob3Zlci1iZzpob3ZlciB7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZjhmOWZhO1xyXG4gICAgY3Vyc29yOiBwb2ludGVyO1xyXG4gIH1cclxuICAiXSwic291cmNlUm9vdCI6IiJ9 */"]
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
//# sourceMappingURL=src_app_empolyee_Reports_dashboard-report_dashboard-report_component_ts.js.map