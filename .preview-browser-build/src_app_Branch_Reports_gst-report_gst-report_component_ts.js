"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_Branch_Reports_gst-report_gst-report_component_ts"],{

/***/ 90021:
/*!*******************************************************************!*\
  !*** ./src/app/Branch/Reports/gst-report/gst-report.component.ts ***!
  \*******************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   GstReportComponent: () => (/* binding */ GstReportComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _USER_header_header_component__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ../../../USER/header/header.component */ 36986);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/service/branch.service */ 58277);










const _c0 = ["BranchCity"];
const _c1 = ["BranchName"];
function GstReportComponent_option_24_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "option", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r4 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", item_r4.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r4.cityName);
  }
}
function GstReportComponent_option_32_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](0, "option", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const item_r5 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("value", item_r5.branchUniqueId);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtextInterpolate"](item_r5.city);
  }
}
class GstReportComponent {
  constructor(fb, api, router) {
    this.fb = fb;
    this.api = api;
    this.router = router;
    this.form = this.fb.group({
      fromDate: [this.getTodayDateString(), _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
      toDate: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_3__.Validators.required],
      branchCity: [''],
      branchName: ['']
    });
  }
  ngOnInit() {
    this.api.GetCities().subscribe(res => {
      this.citydata = res;
      setTimeout(() => $(this.BranchCity.nativeElement).select2(), 0);
    });
    this.api.GetBranch().subscribe(res => {
      this.branchdata = res;
      setTimeout(() => $(this.BranchName.nativeElement).select2(), 0);
    });
    this.getProfileData();
  }
  ngAfterViewInit() {
    $(this.BranchCity.nativeElement).on('select2:select', event => {
      const selectedCity = event.params.data.id;
      this.form.patchValue({
        branchCity: selectedCity
      }); // Corrected
    });

    $(this.BranchName.nativeElement).on('select2:select', event => {
      const selectedBranch = event.params.data.id;
      this.form.patchValue({
        branchName: selectedBranch
      }); // Corrected
    });
  }

  getProfileData() {
    this.api.GetProfileData().subscribe(res => {
      this.pfdata = res;
    });
  }
  GstReport() {
    const payload = this.form.value;
    this.api.SenderRecevierGstReport(payload).subscribe({
      next: res => {
        this.gstdata = res;
        this.router.navigateByUrl('/gstdata', {
          state: {
            data: res
          }
        });
      },
      error: err => {
        console.error('Error fetching report:', err);
      }
    });
  }
  getTodayDateString() {
    const today = new Date();
    const year = today.getFullYear();
    const month = ('0' + (today.getMonth() + 1)).slice(-2);
    const day = ('0' + today.getDate()).slice(-2);
    return `${year}-${month}-${day}`;
  }
  static {
    this.ɵfac = function GstReportComponent_Factory(t) {
      return new (t || GstReportComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_1__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_4__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineComponent"]({
      type: GstReportComponent,
      selectors: [["app-gst-report"]],
      viewQuery: function GstReportComponent_Query(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c0, 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵviewQuery"](_c1, 5);
        }
        if (rf & 2) {
          let _t;
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.BranchCity = _t.first);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵqueryRefresh"](_t = _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵloadQuery"]()) && (ctx.BranchName = _t.first);
        }
      },
      hostAttrs: [1, "reports-page"],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵStandaloneFeature"]],
      decls: 36,
      vars: 3,
      consts: [[1, "reports-shell"], [1, "container", "section-border", "mt-5", "pb-4"], [1, "text-center", "fw-bold", "text-danger"], [1, "rounded", "p-4", 2, "margin-top", "2rem"], [3, "formGroup"], [1, "row", "mb-3"], [1, "col-md-6"], [1, "form-label"], ["type", "date", "formControlName", "fromDate", 1, "form-control", "form-control-sm"], ["type", "date", "formControlName", "toDate", 1, "form-control", "form-control-sm"], ["formControlName", "branchCity", 1, "form-select", "form-select-sm"], ["BranchCity", ""], ["value", "", "selected", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "branchName", 1, "form-select", "form-select-sm"], ["BranchName", ""], [1, "d-grid", "gap-2", "col-2", "mx-auto", "mt-4"], ["type", "button", 1, "btn", "btn-success", "w-100", 3, "click"], [3, "value"]],
      template: function GstReportComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](0, "app-header");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](1, "main", 0)(2, "div", 1)(3, "h5", 2)(4, "u");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](5, "Sender Receiver GST Report");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](6, "div", 3)(7, "form", 4)(8, "div", 5)(9, "div", 6)(10, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](11, "From Date:");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](12, "input", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](13, "div", 6)(14, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](15, "To Date:");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelement"](16, "input", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](17, "div", 6)(18, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](19, "Branch City:");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](20, "select", 10, 11)(22, "option", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](23, "Select City");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](24, GstReportComponent_option_24_Template, 2, 2, "option", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](25, "div", 6)(26, "label", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](27, "Branch Name:");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](28, "select", 14, 15)(30, "option", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](31, "Select Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtemplate"](32, GstReportComponent_option_32_Template, 2, 2, "option", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementStart"](33, "div", 16)(34, "button", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵlistener"]("click", function GstReportComponent_Template_button_click_34_listener() {
            return ctx.GstReport();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵtext"](35, "Load");
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵelementEnd"]()()()()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](7);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](17);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.citydata);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵproperty"]("ngForOf", ctx.branchdata);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_5__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_5__.NgForOf, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_3__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_3__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_3__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_0__.HeaderComponent],
      styles: [".section-border[_ngcontent-%COMP%] {\n  border: 1px solid #ccc; \n\n  border-radius: 5px;\n  padding: 15px;\n  background-color: #fff;\n  margin-bottom: 20px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvY29tcG9uZW50cy9fcmVwb3J0LXRhYmxlLnNjc3MiLCJ3ZWJwYWNrOi8vLi9zcmMvYXBwL0JyYW5jaC9SZXBvcnRzL2dzdC1yZXBvcnQvZ3N0LXJlcG9ydC5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLHNCQUFBLEVBQUEsc0JBQUE7RUFDQSxrQkFBQTtFQUNBLGFBQUE7RUFDQSxzQkFBQTtFQUNBLG1CQUFBO0FDQ0oiLCJzb3VyY2VzQ29udGVudCI6WyIuc2VjdGlvbi1ib3JkZXIge1xyXG4gICAgYm9yZGVyOiAxcHggc29saWQgI2NjYzsgLyogbGlnaHQgZ3JheSBib3JkZXIgKi9cclxuICAgIGJvcmRlci1yYWRpdXM6IDVweDtcclxuICAgIHBhZGRpbmc6IDE1cHg7XHJcbiAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmO1xyXG4gICAgbWFyZ2luLWJvdHRvbTogMjBweDtcclxuICB9XHJcbiAgIiwiLnNlY3Rpb24tYm9yZGVyIHtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYzsgLyogbGlnaHQgZ3JheSBib3JkZXIgKi9cbiAgYm9yZGVyLXJhZGl1czogNXB4O1xuICBwYWRkaW5nOiAxNXB4O1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjZmZmO1xuICBtYXJnaW4tYm90dG9tOiAyMHB4O1xufSJdLCJzb3VyY2VSb290IjoiIn0= */"]
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=src_app_Branch_Reports_gst-report_gst-report_component_ts.js.map