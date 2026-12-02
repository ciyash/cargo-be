"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["default-src_app_Branch_parcel-loading-data_parcel-loading-data_component_ts"],{

/***/ 253:
/*!*****************************************************************************!*\
  !*** ./src/app/Branch/parcel-loading-data/parcel-loading-data.component.ts ***!
  \*****************************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ParcelLoadingDataComponent: () => (/* binding */ ParcelLoadingDataComponent)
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
function ParcelLoadingDataComponent_app_header_0_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelement"](0, "app-header");
  }
}
function ParcelLoadingDataComponent_option_17_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](0, "option", 21);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const city_r7 = ctx.$implicit;
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("value", city_r7.cityName);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtextInterpolate"](city_r7.cityName);
  }
}
function ParcelLoadingDataComponent_option_25_Template(rf, ctx) {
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
function ParcelLoadingDataComponent_option_35_Template(rf, ctx) {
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
class ParcelLoadingDataComponent {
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
      // Set the default value from form ('' or any pre-filled value)
      $(this.selectElem.nativeElement).val(this.form1.value.fromCity).trigger('change');
      // Handle selection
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
  static {
    this.ɵfac = function ParcelLoadingDataComponent_Factory(t) {
      return new (t || ParcelLoadingDataComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](src_app_service_branch_service__WEBPACK_IMPORTED_MODULE_3__.BranchService), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormBuilder));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineComponent"]({
      type: ParcelLoadingDataComponent,
      selectors: [["app-parcel-loading-data"]],
      viewQuery: function ParcelLoadingDataComponent_Query(rf, ctx) {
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
      vars: 13,
      consts: [[4, "ngIf"], [1, "text-center", "mb-4", "pt-5", 2, "color", "#3C3C3C", "font-size", "20px", "font-family", "Poppins", "font-weight", "500", "text-decoration", "underline"], [1, "container", "mb-5", "pt-5", "pb-5", 2, "border", "1px solid #7C7C7C"], [3, "formGroup"], [1, "row", "g-3"], [1, "col-md-4", "col-sm-12"], [1, "form-label"], ["type", "date", "formControlName", "fromDate", 1, "form-control", "form-control-sm"], ["formControlName", "fromCity", 1, "form-select", "form-select-sm"], ["selectElem", ""], ["value", ""], [3, "value", 4, "ngFor", "ngForOf"], ["formControlName", "fromBranch", 1, "form-select", "form-select-sm"], ["pickupbranch", ""], ["value", "all", "selected", ""], ["type", "date", "formControlName", "toDate", 1, "form-control", "form-control-sm"], ["multiple", "", 1, "form-control", 3, "routeOrigin", "routeCitySelection", "change"], ["demoSelect", ""], [1, "col-md-4", "col-sm-12", "mt-4"], [1, "d-flex", "justify-content-start", "pt-4"], ["type", "button", 1, "btn", "btn-success", "btn-sm", 2, "width", "10rem", 3, "click"], [3, "value"]],
      template: function ParcelLoadingDataComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](0, ParcelLoadingDataComponent_app_header_0_Template, 1, 0, "app-header", 0);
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
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](17, ParcelLoadingDataComponent_option_17_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](18, "div", 5)(19, "label", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](20, "Book Branch");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](21, "select", 12, 13)(23, "option", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtext"](24, "Select All");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](25, ParcelLoadingDataComponent_option_25_Template, 2, 2, "option", 11);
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
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("change", function ParcelLoadingDataComponent_Template_select_change_33_listener($event) {
            return ctx.onToCityChange($event);
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵtemplate"](35, ParcelLoadingDataComponent_option_35_Template, 2, 2, "option", 11);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipe"](36, "otherRouteCities");
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵelementStart"](37, "div", 18)(38, "div", 19)(39, "button", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵlistener"]("click", function ParcelLoadingDataComponent_Template_button_click_39_listener() {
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
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.cities || _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction0"](10, _c3));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", ctx.pdata || _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction0"](11, _c3));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("routeOrigin", ctx.form1.get("fromCity"))("routeCitySelection", ctx.form1.get("toCity"));
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵadvance"](2);
          _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵproperty"]("ngForOf", _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpipeBind2"](36, 7, ctx.cities || _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵpureFunction0"](12, _c3), ctx.form1.value.fromCity));
        }
      },
      dependencies: [src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.RouteCitiesModule, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.DistinctRouteCityDirective, src_app_shared_route_cities_module__WEBPACK_IMPORTED_MODULE_0__.OtherRouteCitiesPipe, _angular_common__WEBPACK_IMPORTED_MODULE_6__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgForOf, _angular_common__WEBPACK_IMPORTED_MODULE_6__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgSelectOption, _angular_forms__WEBPACK_IMPORTED_MODULE_5__["ɵNgSelectMultipleOption"], _angular_forms__WEBPACK_IMPORTED_MODULE_5__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.SelectControlValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_5__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_7__.RouterModule, _USER_header_header_component__WEBPACK_IMPORTED_MODULE_1__.HeaderComponent, _USER_footer_footer_component__WEBPACK_IMPORTED_MODULE_2__.FooterComponent],
      styles: [".custom-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  border-bottom: 1px solid #ccc;\n}\n\n  .ss-main .ss-multi-selected .ss-values .ss-value {\n  background-color: #034F92 !important;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  color: #3C3C3C;\n  font-size: 15.17px;\n  font-family: Poppins;\n  font-weight: 500;\n  word-wrap: break-word;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%] {\n  width: 100%;\n  border-collapse: collapse;\n}\n\n\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important; \n\n  color: white !important;\n}\n\n.table[_ngcontent-%COMP%]   th[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #2B478B !important; \n\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  padding: 10px;\n  text-align: center;\n  border: 1px solid #ccc;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   .highlight-row[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  background-color: #354F9E !important; \n\n  font-weight: bold;\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  border: 1px solid #ccc;\n  color: black;\n}\n\n\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\ntd[_ngcontent-%COMP%] {\n  background: #8FA0C4;\n  color: white;\n}\n\n.primary[_ngcontent-%COMP%] {\n  background-color: brown;\n  position: sticky;\n}\n\nth[_ngcontent-%COMP%] {\n  background: #143374;\n  color: white;\n  border-radius: 0;\n  top: 0;\n  padding: 10px;\n}\n\n.table[_ngcontent-%COMP%]   thead[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n  text-align: center;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(odd) {\n  background-color: #2B478B !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   tr[_ngcontent-%COMP%]:nth-child(even) {\n  background-color: #3C5898 !important;\n}\n\n.table[_ngcontent-%COMP%]   tbody[_ngcontent-%COMP%]   td[_ngcontent-%COMP%] {\n  color: white;\n}\n\n.table[_ngcontent-%COMP%]   input.form-control[_ngcontent-%COMP%] {\n  background-color: #B0C4DE !important;\n  border: none;\n  color: black;\n  text-align: center;\n}\n\n.text-danger[_ngcontent-%COMP%] {\n  color: red !important;\n}\n\n.done[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  color: white !important;\n}\n\n.form-control[_ngcontent-%COMP%], .btn[_ngcontent-%COMP%] {\n  border-radius: 5px;\n}\n\n@media (max-width: 768px) {\n  .container[_ngcontent-%COMP%] {\n    max-width: 100%;\n    padding: 15px;\n  }\n  .btn[_ngcontent-%COMP%] {\n    width: 100%;\n  }\n}\n.btn-primary[_ngcontent-%COMP%] {\n  background-color: #143374 !important;\n  border-color: #143374 !important;\n}\n\n.select2-container[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  height: 34px !important;\n}\n\n.select2-container--default[_ngcontent-%COMP%]   .select2-selection--single[_ngcontent-%COMP%] {\n  border: 1px solid #ccc !important;\n  border-radius: 0px !important;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9zdHlsZXMvY29tcG9uZW50cy9fbG9hZGluZy1yZXBvcnQuc2NzcyIsIndlYnBhY2s6Ly8uL3NyYy9hcHAvQnJhbmNoL3BhcmNlbC1sb2FkaW5nLWRhdGEvcGFyY2VsLWxvYWRpbmctZGF0YS5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFBQTtFQUNJLGFBQUE7RUFDQSw2QkFBQTtBQ0NKOztBRElBO0VBQ0Usb0NBQUE7QUNERjs7QURXQTtFQUNFLGNBQUE7RUFDRixrQkFBQTtFQUNBLG9CQUFBO0VBQ0EsZ0JBQUE7RUFDQSxxQkFBQTtBQ1JBOztBRGFBO0VBQ0UsdUJBQUE7RUFDQSxnQkFBQTtBQ1ZGOztBRGFDO0VBR0MsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsYUFBQTtBQ1pGOztBRGdCRTtFQUNJLFdBQUE7RUFDQSx5QkFBQTtBQ2JOOztBRGdCRSw2QkFBQTtBQUNBO0VBQ0ksb0NBQUEsRUFBQSxjQUFBO0VBQ0EsdUJBQUE7QUNiTjs7QURnQkU7RUFDSSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtBQ2JOOztBRGdCRSxzQkFBQTtBQUNBO0VBQ0ksb0NBQUEsRUFBQSwwQkFBQTtFQUNBLFlBQUE7QUNiTjs7QURnQkU7RUFDSSxhQUFBO0VBQ0Esa0JBQUE7RUFDQSxzQkFBQTtBQ2JOOztBRGdCRTtFQUNJLG9DQUFBLEVBQUEsNEJBQUE7RUFDQSxpQkFBQTtFQUNBLFlBQUE7QUNiTjs7QURnQkU7RUFFSSxzQkFBQTtFQUNBLFlBQUE7QUNkTjs7QURpQkUsa0JBQUE7QUFDQTtFQUNJLHFCQUFBO0FDZE47O0FEcUJFO0VBQ0ksbUJBQUE7RUFDQSxZQUFBO0FDbEJOOztBRG9CSTtFQUNFLHVCQUFBO0VBQ0EsZ0JBQUE7QUNqQk47O0FEb0JLO0VBQ0MsbUJBQUE7RUFDQSxZQUFBO0VBQ0EsZ0JBQUE7RUFDQSxNQUFBO0VBQ0EsYUFBQTtBQ2pCTjs7QUR1Qkk7RUFDRSxvQ0FBQTtFQUNBLHVCQUFBO0VBQ0Esa0JBQUE7QUNwQk47O0FEd0JFO0VBQ0ksb0NBQUE7QUNyQk47O0FEdUJFO0VBQ0ksb0NBQUE7QUNwQk47O0FEc0JFO0VBQ0ksWUFBQTtBQ25CTjs7QURxQkU7RUFDSSxvQ0FBQTtFQUNBLFlBQUE7RUFDQSxZQUFBO0VBQ0Esa0JBQUE7QUNsQk47O0FEb0JFO0VBQ0kscUJBQUE7QUNqQk47O0FEb0JFO0VBQ0ksb0NBQUE7RUFDQSx1QkFBQTtBQ2pCTjs7QURzQkE7RUFDRSxrQkFBQTtBQ25CRjs7QURxQkE7RUFDRTtJQUNJLGVBQUE7SUFDQSxhQUFBO0VDbEJKO0VEb0JBO0lBQ0ksV0FBQTtFQ2xCSjtBQUNGO0FEcUJBO0VBQ0Usb0NBQUE7RUFDQSxnQ0FBQTtBQ25CRjs7QUR1QkE7RUFDRSx1QkFBQTtBQ3BCRjs7QURzQkE7RUFDTyxpQ0FBQTtFQUNKLDZCQUFBO0FDbkJIIiwic291cmNlc0NvbnRlbnQiOlsiLmN1c3RvbS1yb3cgdGQge1xyXG4gICAgcGFkZGluZzogMTBweDtcclxuICAgIGJvcmRlci1ib3R0b206IDFweCBzb2xpZCAjY2NjO1xyXG4gIH1cclxuICBcclxuXHJcblxyXG46Om5nLWRlZXAgLnNzLW1haW4gLnNzLW11bHRpLXNlbGVjdGVkIC5zcy12YWx1ZXMgLnNzLXZhbHVlIHtcclxuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMDM0RjkyICFpbXBvcnRhbnQ7XHJcbn1cclxuXHJcblxyXG5cclxuLy8gLmZvcm0tbGFiZWw6OmFmdGVyIHtcclxuLy8gICBjb250ZW50OiBcIiAqXCI7IFxyXG4vLyAgIGNvbG9yOiByZWQ7XHJcbi8vICAgZm9udC13ZWlnaHQ6IGJvbGQ7XHJcbi8vIH1cclxuLmZvcm0tbGFiZWx7XHJcbiAgY29sb3I6ICMzQzNDM0M7XHJcbmZvbnQtc2l6ZTogMTUuMTdweDtcclxuZm9udC1mYW1pbHk6IFBvcHBpbnM7XHJcbmZvbnQtd2VpZ2h0OiA1MDA7XHJcbndvcmQtd3JhcDogYnJlYWstd29yZFxyXG59XHJcbi8vIGxrYWRuY2xrYWRua25kXHJcblxyXG5cclxuLnByaW1hcnl7XHJcbiAgYmFja2dyb3VuZC1jb2xvcjogYnJvd247XHJcbiAgcG9zaXRpb246IHN0aWNreTtcclxufVxyXG5cclxuIHRoIHtcclxuICAvLyBiYWNrZ3JvdW5kOiAjMTQzMzc0O1xyXG4gIC8vIGNvbG9yOiB3aGl0ZTtcclxuICBib3JkZXItcmFkaXVzOiAwO1xyXG4gIHRvcDogMDtcclxuICBwYWRkaW5nOiAxMHB4O1xyXG59XHJcblxyXG5cclxuICAudGFibGUge1xyXG4gICAgICB3aWR0aDogMTAwJTtcclxuICAgICAgYm9yZGVyLWNvbGxhcHNlOiBjb2xsYXBzZTtcclxuICB9XHJcblxyXG4gIC8qIFRhYmxlIEhlYWRlciAoRGFyayBCbHVlKSAqL1xyXG4gIC50YWJsZSB0aGVhZCB0ciB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDsgLyogRGFyayBCbHVlICovXHJcbiAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xyXG4gIH1cclxuXHJcbiAgLnRhYmxlIHRoIHtcclxuICAgICAgcGFkZGluZzogMTBweDtcclxuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gICAgICBib3JkZXI6IDFweCBzb2xpZCAjY2NjO1xyXG4gIH1cclxuXHJcbiAgLyogTm9ybWFsIFRhYmxlIFJvd3MgKi9cclxuICAudGFibGUgdGJvZHkgdHIge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7IC8qIFNsaWdodGx5IGxpZ2h0ZXIgYmx1ZSAqL1xyXG4gICAgICBjb2xvcjogd2hpdGU7XHJcbiAgfVxyXG5cclxuICAudGFibGUgdGJvZHkgdGQge1xyXG4gICAgICBwYWRkaW5nOiAxMHB4O1xyXG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XHJcbiAgfVxyXG5cclxuICAudGFibGUgdGJvZHkgLmhpZ2hsaWdodC1yb3cgdGQge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMzU0RjlFICFpbXBvcnRhbnQ7IC8qIERpZmZlcmVudCBzaGFkZSBvZiBibHVlICovXHJcbiAgICAgIGZvbnQtd2VpZ2h0OiBib2xkO1xyXG4gICAgICBjb2xvcjogd2hpdGU7XHJcbiAgfVxyXG5cclxuICAudGFibGUgdGJvZHkgaW5wdXQuZm9ybS1jb250cm9sIHtcclxuICAgICAgLy8gYmFja2dyb3VuZC1jb2xvcjogI0IwQzRERSAhaW1wb3J0YW50OyBcclxuICAgICAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcclxuICAgICAgY29sb3I6IGJsYWNrO1xyXG4gIH1cclxuXHJcbiAgLyogRGVsZXRlIEJ1dHRvbiAqL1xyXG4gIC50ZXh0LWRhbmdlciB7XHJcbiAgICAgIGNvbG9yOiByZWQgIWltcG9ydGFudDtcclxuICB9XHJcblxyXG5cclxuXHJcblxyXG5cclxuICB0ZHtcclxuICAgICAgYmFja2dyb3VuZDogIzhGQTBDNDtcclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgfVxyXG4gICAgLnByaW1hcnl7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6IGJyb3duO1xyXG4gICAgICBwb3NpdGlvbjogc3RpY2t5O1xyXG4gICAgfVxyXG4gIFxyXG4gICAgIHRoIHtcclxuICAgICAgYmFja2dyb3VuZDogIzE0MzM3NDtcclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gICAgICBib3JkZXItcmFkaXVzOiAwO1xyXG4gICAgICB0b3A6IDA7XHJcbiAgICAgIHBhZGRpbmc6IDEwcHg7XHJcbiAgICB9XHJcbiAgXHJcbiAgXHJcbiAgICAgXHJcbiAgXHJcbiAgICAudGFibGUgdGhlYWQgdHIge1xyXG4gICAgICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XHJcbiAgICAgIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xyXG4gICAgICB0ZXh0LWFsaWduOiBjZW50ZXI7XHJcbiAgfVxyXG4gIFxyXG4gIFxyXG4gIC50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQob2RkKSB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMyQjQ3OEIgIWltcG9ydGFudDtcclxuICB9XHJcbiAgLnRhYmxlIHRib2R5IHRyOm50aC1jaGlsZChldmVuKSB7XHJcbiAgICAgIGJhY2tncm91bmQtY29sb3I6ICMzQzU4OTggIWltcG9ydGFudDtcclxuICB9XHJcbiAgLnRhYmxlIHRib2R5IHRkIHtcclxuICAgICAgY29sb3I6IHdoaXRlO1xyXG4gIH1cclxuICAudGFibGUgaW5wdXQuZm9ybS1jb250cm9sIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogI0IwQzRERSAhaW1wb3J0YW50O1xyXG4gICAgICBib3JkZXI6IG5vbmU7XHJcbiAgICAgIGNvbG9yOiBibGFjaztcclxuICAgICAgdGV4dC1hbGlnbjogY2VudGVyO1xyXG4gIH1cclxuICAudGV4dC1kYW5nZXIge1xyXG4gICAgICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XHJcbiAgfVxyXG4gIFxyXG4gIC5kb25lIHtcclxuICAgICAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xyXG4gICAgICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcclxuICBcclxufVxyXG5cclxuXHJcbi5mb3JtLWNvbnRyb2wsIC5idG4ge1xyXG4gIGJvcmRlci1yYWRpdXM6IDVweDtcclxufVxyXG5AbWVkaWEgKG1heC13aWR0aDogNzY4cHgpIHtcclxuICAuY29udGFpbmVyIHtcclxuICAgICAgbWF4LXdpZHRoOiAxMDAlO1xyXG4gICAgICBwYWRkaW5nOiAxNXB4O1xyXG4gIH1cclxuICAuYnRuIHtcclxuICAgICAgd2lkdGg6IDEwMCU7XHJcbiAgfVxyXG59XHJcblxyXG4uYnRuLXByaW1hcnkge1xyXG4gIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxuICBib3JkZXItY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDtcclxufVxyXG5cclxuXHJcbi5zZWxlY3QyLWNvbnRhaW5lciAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZXtcclxuICBoZWlnaHQ6MzRweCAhaW1wb3J0YW50O1xyXG59XHJcbi5zZWxlY3QyLWNvbnRhaW5lci0tZGVmYXVsdCAuc2VsZWN0Mi1zZWxlY3Rpb24tLXNpbmdsZXtcclxuICAgICAgIGJvcmRlcjogMXB4IHNvbGlkICNjY2MgIWltcG9ydGFudDsgXHJcbiAgIGJvcmRlci1yYWRpdXM6IDBweCAhaW1wb3J0YW50OyBcclxufVxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcblxyXG5cclxuXHJcbiIsIi5jdXN0b20tcm93IHRkIHtcbiAgcGFkZGluZzogMTBweDtcbiAgYm9yZGVyLWJvdHRvbTogMXB4IHNvbGlkICNjY2M7XG59XG5cbjo6bmctZGVlcCAuc3MtbWFpbiAuc3MtbXVsdGktc2VsZWN0ZWQgLnNzLXZhbHVlcyAuc3MtdmFsdWUge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMDM0RjkyICFpbXBvcnRhbnQ7XG59XG5cbi5mb3JtLWxhYmVsIHtcbiAgY29sb3I6ICMzQzNDM0M7XG4gIGZvbnQtc2l6ZTogMTUuMTdweDtcbiAgZm9udC1mYW1pbHk6IFBvcHBpbnM7XG4gIGZvbnQtd2VpZ2h0OiA1MDA7XG4gIHdvcmQtd3JhcDogYnJlYWstd29yZDtcbn1cblxuLnByaW1hcnkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiBicm93bjtcbiAgcG9zaXRpb246IHN0aWNreTtcbn1cblxudGgge1xuICBib3JkZXItcmFkaXVzOiAwO1xuICB0b3A6IDA7XG4gIHBhZGRpbmc6IDEwcHg7XG59XG5cbi50YWJsZSB7XG4gIHdpZHRoOiAxMDAlO1xuICBib3JkZXItY29sbGFwc2U6IGNvbGxhcHNlO1xufVxuXG4vKiBUYWJsZSBIZWFkZXIgKERhcmsgQmx1ZSkgKi9cbi50YWJsZSB0aGVhZCB0ciB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMxNDMzNzQgIWltcG9ydGFudDsgLyogRGFyayBCbHVlICovXG4gIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xufVxuXG4udGFibGUgdGgge1xuICBwYWRkaW5nOiAxMHB4O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG4gIGJvcmRlcjogMXB4IHNvbGlkICNjY2M7XG59XG5cbi8qIE5vcm1hbCBUYWJsZSBSb3dzICovXG4udGFibGUgdGJvZHkgdHIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMkI0NzhCICFpbXBvcnRhbnQ7IC8qIFNsaWdodGx5IGxpZ2h0ZXIgYmx1ZSAqL1xuICBjb2xvcjogd2hpdGU7XG59XG5cbi50YWJsZSB0Ym9keSB0ZCB7XG4gIHBhZGRpbmc6IDEwcHg7XG4gIHRleHQtYWxpZ246IGNlbnRlcjtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcbn1cblxuLnRhYmxlIHRib2R5IC5oaWdobGlnaHQtcm93IHRkIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzM1NEY5RSAhaW1wb3J0YW50OyAvKiBEaWZmZXJlbnQgc2hhZGUgb2YgYmx1ZSAqL1xuICBmb250LXdlaWdodDogYm9sZDtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4udGFibGUgdGJvZHkgaW5wdXQuZm9ybS1jb250cm9sIHtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYztcbiAgY29sb3I6IGJsYWNrO1xufVxuXG4vKiBEZWxldGUgQnV0dG9uICovXG4udGV4dC1kYW5nZXIge1xuICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XG59XG5cbnRkIHtcbiAgYmFja2dyb3VuZDogIzhGQTBDNDtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4ucHJpbWFyeSB7XG4gIGJhY2tncm91bmQtY29sb3I6IGJyb3duO1xuICBwb3NpdGlvbjogc3RpY2t5O1xufVxuXG50aCB7XG4gIGJhY2tncm91bmQ6ICMxNDMzNzQ7XG4gIGNvbG9yOiB3aGl0ZTtcbiAgYm9yZGVyLXJhZGl1czogMDtcbiAgdG9wOiAwO1xuICBwYWRkaW5nOiAxMHB4O1xufVxuXG4udGFibGUgdGhlYWQgdHIge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XG4gIGNvbG9yOiB3aGl0ZSAhaW1wb3J0YW50O1xuICB0ZXh0LWFsaWduOiBjZW50ZXI7XG59XG5cbi50YWJsZSB0Ym9keSB0cjpudGgtY2hpbGQob2RkKSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMyQjQ3OEIgIWltcG9ydGFudDtcbn1cblxuLnRhYmxlIHRib2R5IHRyOm50aC1jaGlsZChldmVuKSB7XG4gIGJhY2tncm91bmQtY29sb3I6ICMzQzU4OTggIWltcG9ydGFudDtcbn1cblxuLnRhYmxlIHRib2R5IHRkIHtcbiAgY29sb3I6IHdoaXRlO1xufVxuXG4udGFibGUgaW5wdXQuZm9ybS1jb250cm9sIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogI0IwQzRERSAhaW1wb3J0YW50O1xuICBib3JkZXI6IG5vbmU7XG4gIGNvbG9yOiBibGFjaztcbiAgdGV4dC1hbGlnbjogY2VudGVyO1xufVxuXG4udGV4dC1kYW5nZXIge1xuICBjb2xvcjogcmVkICFpbXBvcnRhbnQ7XG59XG5cbi5kb25lIHtcbiAgYmFja2dyb3VuZC1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xuICBjb2xvcjogd2hpdGUgIWltcG9ydGFudDtcbn1cblxuLmZvcm0tY29udHJvbCwgLmJ0biB7XG4gIGJvcmRlci1yYWRpdXM6IDVweDtcbn1cblxuQG1lZGlhIChtYXgtd2lkdGg6IDc2OHB4KSB7XG4gIC5jb250YWluZXIge1xuICAgIG1heC13aWR0aDogMTAwJTtcbiAgICBwYWRkaW5nOiAxNXB4O1xuICB9XG4gIC5idG4ge1xuICAgIHdpZHRoOiAxMDAlO1xuICB9XG59XG4uYnRuLXByaW1hcnkge1xuICBiYWNrZ3JvdW5kLWNvbG9yOiAjMTQzMzc0ICFpbXBvcnRhbnQ7XG4gIGJvcmRlci1jb2xvcjogIzE0MzM3NCAhaW1wb3J0YW50O1xufVxuXG4uc2VsZWN0Mi1jb250YWluZXIgLnNlbGVjdDItc2VsZWN0aW9uLS1zaW5nbGUge1xuICBoZWlnaHQ6IDM0cHggIWltcG9ydGFudDtcbn1cblxuLnNlbGVjdDItY29udGFpbmVyLS1kZWZhdWx0IC5zZWxlY3QyLXNlbGVjdGlvbi0tc2luZ2xlIHtcbiAgYm9yZGVyOiAxcHggc29saWQgI2NjYyAhaW1wb3J0YW50O1xuICBib3JkZXItcmFkaXVzOiAwcHggIWltcG9ydGFudDtcbn0iXSwic291cmNlUm9vdCI6IiJ9 */"]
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

/***/ })

}]);
//# sourceMappingURL=default-src_app_Branch_parcel-loading-data_parcel-loading-data_component_ts.js.map