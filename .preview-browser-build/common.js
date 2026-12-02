"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["common"],{

/***/ 37355:
/*!*****************************************!*\
  !*** ./src/app/service/auth.service.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AuthService: () => (/* binding */ AuthService)
/* harmony export */ });
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);




const AUTH_API = src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.baseUrl.replace(/\/+$/, '') + '/';
const login_API = AUTH_API;
const httpOptions = {
  headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpHeaders({
    'Content-Type': 'application/json'
  })
};
class AuthService {
  constructor(http) {
    this.http = http;
  }
  login(identifier, password, companyId) {
    return this.http.post(AUTH_API + 'subadmin-auth/login', {
      ...(companyId ? {
        companyId
      } : {}),
      identifier: identifier.trim(),
      password: password
    }, httpOptions);
  }
  Companylogin(payload) {
    return this.http.post(login_API + 'company/login', payload, httpOptions);
  }
  static {
    this.ɵfac = function AuthService_Factory(t) {
      return new (t || AuthService)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_1__.HttpClient));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: AuthService,
      factory: AuthService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 23298:
/*!*****************************************!*\
  !*** ./src/app/shared/stored-report.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   readStoredReport: () => (/* binding */ readStoredReport)
/* harmony export */ });
/** Reports can be opened directly or refreshed with missing/corrupt cached data. */
function readStoredReport(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || 'null');
    return value !== null && typeof value === 'object' ? value : null;
  } catch {
    return null;
  }
}

/***/ })

}]);
//# sourceMappingURL=common.js.map