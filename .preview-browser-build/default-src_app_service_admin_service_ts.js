"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["default-src_app_service_admin_service_ts"],{

/***/ 95832:
/*!******************************************!*\
  !*** ./src/app/service/admin.service.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AdminService: () => (/* binding */ AdminService)
/* harmony export */ });
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _http_options__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./http-options */ 76579);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _token_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./token.service */ 37074);





const AUTH_API = src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.baseUrl.replace(/\/+$/, '') + '/';
class AdminService {
  constructor(http, token) {
    this.http = http;
    this.token = token;
  }
  createBranch(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'branch', {
      name: value.name,
      branchType: value.branchType,
      city: value.city,
      location: value.location,
      address: value.address,
      phone: value.phone,
      pincode: value.pincode,
      state: value.state,
      country: value.country,
      alternateMobile: value.alternateMobile
    }, httpOptions);
  }
  UpdateBranch(id, value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'branch/update/' + id, {
      "name": value.name,
      "branchType": value.branchType,
      "city": value.city,
      "location": value.location,
      "address": value.address,
      "phone": value.phone,
      "pincode": value.pincode,
      "state": value.state,
      "country": value.country,
      "alternateMobile": value.alternateMobile
    }, httpOptions);
  }
  ALLGetBranch() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'branch', httpOptions);
  }
  DeleteBranch(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.delete(AUTH_API + 'branch/delete/' + id, httpOptions);
  }
  createEmployee(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'subadmin-auth/signup', {
      name: value.name,
      'username': value.username,
      'branchId': value.branchId,
      branchCity: value.branchCity,
      'location': value.location,
      'phone': value.phone,
      'email': value.email,
      'password': value.password,
      'documents': value.documents,
      'role': value.role,
      permissions: value.permissions
      // "companyName":value.companyName
    }, httpOptions);
  }
  createAdmin(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'subadmin-auth/signup-by-company', {
      name: value.name,
      'username': value.username,
      'branchId': value.branchId,
      'location': value.location,
      'phone': value.phone,
      'email': value.email,
      'password': value.password,
      'documents': value.documents,
      'role': value.role
      // "companyName":value.companyName
    }, httpOptions);
  }
  UpdateEmployee(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'subadmin-auth/update-profile/' + encodeURIComponent(value.id), {
      name: value.name,
      'username': value.username,
      'branchId': value.branchId,
      branchCity: value.branchCity,
      'location': value.location,
      'phone': value.phone,
      'email': value.email,
      'password': value.password,
      'documents': value.documents,
      'role': value.role,
      permissions: value.permissions,
      "companyName": value.companyName
    }, httpOptions);
  }
  GetProfileData() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'subadmin-auth/profile', httpOptions);
  }
  UpdateAdminProfile(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'subadmin-auth/admin-profile', {
      "companyName": value.companyName,
      "name": value.name,
      "username": value.username,
      "location": value.location,
      "address": value.address,
      "phone": value.phone,
      "email": value.email,
      "branchId": value.branchId
    }, httpOptions);
  }
  ChangePassword(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'subadmin-auth/change-password', {
      "oldPassword": value.oldPassword,
      "newPassword": value.newPassword
    }, httpOptions);
  }
  Forgotemailentry(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'subadmin-auth/forgot-password', {
      "email": value.email
    }, httpOptions);
  }
  resetPassword(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'subadmin-auth/reset-password', {
      "email": value.email,
      "otp": value.otp,
      "newPassword": value.newPassword
    }, httpOptions);
  }
  createVehicle(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'vehicle', {
      vehicleNo: value.vehicleNo,
      vehicleType: value.vehicleType,
      registrationNo: value.registrationNo,
      date: value.date,
      RC: value.RC,
      polutionExpDate: value.polutionExpDate,
      fuelType: value.fuelType,
      branch: value.branch,
      vehicleStatus: value.vehicleStatus
    }, httpOptions);
  }
  UpdateVehicle(id, value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'vehicle/' + id, {
      vehicleNo: value.vehicleNo,
      vehicleType: value.vehicleType,
      registrationNo: value.registrationNo,
      date: value.date,
      RC: value.RC,
      polutionExpDate: value.polutionExpDate,
      fuelType: value.fuelType,
      branch: value.branch,
      vehicleStatus: value.vehicleStatus
    }, httpOptions);
  }
  DeleteVehicleData(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.delete(AUTH_API + 'vehicle/' + id, httpOptions);
  }
  //city name apis
  createCityname(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'multi-router/cities', {
      "cityName": value.cityName,
      "state": value.state
    }, httpOptions);
  }
  UpdateCityname(id, value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'multi-router/cities/' + id, {
      "cityName": value.cityName,
      "state": value.state
    }, httpOptions);
  }
  DeleteCityname(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.delete(AUTH_API + 'multi-router/cities/' + id, httpOptions);
  }
  //add dispatch type
  createdispatch(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'multi-router/dispatch-types', {
      "name": value.name
    }, httpOptions);
  }
  GetDispatchtypeData() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'multi-router/dispatch-types', httpOptions);
  }
  Updatedispatch(id, value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'multi-router/dispatch-types/' + id, {
      "name": value.name
    }, httpOptions);
  }
  Deletedispatch(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.delete(AUTH_API + 'multi-router/dispatch-types/' + id, httpOptions);
  }
  //add extra charges
  creatextracharges(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'extra-charge', {
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "serviceCharge": value.serviceCharge,
      "loadingCharge": value.loadingCharge,
      "cartageCharge": value.cartageCharge
    }, httpOptions);
  }
  GetextrachargesData() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'extra-charge', httpOptions);
  }
  Updateextracharges(id, value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'extra-charge/' + id, {
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "serviceCharge": value.serviceCharge,
      "loadingCharge": value.loadingCharge,
      "cartageCharge": value.cartageCharge
    }, httpOptions);
  }
  Deletecharges(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.delete(AUTH_API + 'extra-charge/' + id, httpOptions);
  }
  //
  //Employees Apis
  GetEmployeesData() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'subadmin-auth/subadmins', httpOptions);
  }
  GetEmployees() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'subadmin-auth/employees', httpOptions);
  }
  GetUnderBranchEmployees(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'subadmin-auth/branch-wise/' + id, httpOptions);
  }
  PostData(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/sales-summary-branchwise', {
      "date": value.date
    }, httpOptions);
  }
  StatusWiseSummary() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'booking/status-wise-summary', httpOptions);
  }
  SummaryReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/summary-report', {
      "date": value.date
    }, httpOptions);
  }
  BranchData(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/branch-account', {
      "date": value.date
    }, httpOptions);
  }
  ACpartyData(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/acparty-account', {
      "date": value.date
    }, httpOptions);
  }
  static {
    this.ɵfac = function AdminService_Factory(t) {
      return new (t || AdminService)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_4__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵinject"](_token_service__WEBPACK_IMPORTED_MODULE_2__.TokenService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjectable"]({
      token: AdminService,
      factory: AdminService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ })

}]);
//# sourceMappingURL=default-src_app_service_admin_service_ts.js.map