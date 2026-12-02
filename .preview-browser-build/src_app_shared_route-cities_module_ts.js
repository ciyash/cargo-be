"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_shared_route-cities_module_ts"],{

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
//# sourceMappingURL=src_app_shared_route-cities_module_ts.js.map