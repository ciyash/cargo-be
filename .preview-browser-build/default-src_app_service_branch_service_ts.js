"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["default-src_app_service_branch_service_ts"],{

/***/ 58277:
/*!*******************************************!*\
  !*** ./src/app/service/branch.service.ts ***!
  \*******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   BranchService: () => (/* binding */ BranchService)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _http_options__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./http-options */ 76579);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _token_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./token.service */ 37074);






const AUTH_API = src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.baseUrl.replace(/\/+$/, '') + '/';
class BranchService {
  editBookedParcel(grnNo, details) {
    return this.http.patch(AUTH_API + 'booking/grnNo/' + encodeURIComponent(grnNo), details, {
      headers: new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpHeaders({
        'Content-Type': 'application/json',
        'Authorization': 'Bearer ' + this.token.getToken()
      })
    });
  }
  constructor(http, token) {
    this.http = http;
    this.token = token;
  }
  // Generic function to handle all POST API calls
  postData(endpoint, data) {
    const apiUrl = AUTH_API + endpoint.replace(/^\/+/, '');
    return this.http.post(apiUrl, data);
  }
  //
  GetProfileData() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'subadmin-auth/profile', httpOptions);
  }
  GetCities() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'multi-router/cities', httpOptions);
  }
  GetBranch() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'branch', httpOptions);
  }
  GetBranchbyCity(cityName) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'branch/city/' + encodeURIComponent(cityName), httpOptions);
  }
  FilterBookingServiceCharges(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'extra-charge/filter-city-wise', {
      fromCity: value.fromCity,
      toCity: value.toCity
    }, httpOptions);
  }
  searchUser(qry) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + `booking/users/search?query=${qry}`, httpOptions);
  }
  createBooking(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking', {
      "bookedby": value.bookedBy,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "pickUpBranch": value.pickUpBranch,
      "dropBranch": value.dropBranch,
      "totalPrice": value.totalPrice,
      "location": value.location,
      "dispatchType": value.dispatchType,
      "bookingType": value.bookingType,
      "senderName": value.senderName,
      "senderMobile": value.senderMobile,
      "senderAddress": value.senderAddress,
      "senderGst": value.senderGst,
      "receiverName": value.receiverName,
      "receiverMobile": value.receiverMobile,
      "receiverAddress": value.receiverAddress,
      "receiverGst": value.receiverGst,
      "adminUniqueId": value.adminUniqueId,
      "packages": value.packages,
      "serviceCharges": value.serviceCharges,
      "parcelGstAmount": value.parcelGstAmount ?? 0,
      "hamaliCharges": value.hamaliCharges,
      "doorDeliveryCharges": value.doorDeliveryCharges,
      "doorPickupCharges": value.doorPickupCharges,
      "valueOfGoods": value.valueOfGoods,
      "grandTotal": value.grandTotal,
      "agent": value.agent
    }, httpOptions);
  }
  //   return this.http.get(apiUrl, { params });
  // }
  getData(endpoint, paramsObj) {
    const token1 = this.token.getToken();
    const apiUrl = AUTH_API + endpoint.replace(/^\/+/, '');
    const headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpHeaders({
      'Content-Type': 'application/json',
      'Authorization': 'Bearer ' + token1
    });
    let params = new _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpParams();
    if (paramsObj) {
      Object.keys(paramsObj).forEach(key => {
        if (paramsObj[key] !== null && paramsObj[key] !== undefined) {
          params = params.append(key, paramsObj[key]);
        }
      });
    }
    return this.http.get(apiUrl, {
      headers,
      params
    });
  }
  GetBookings() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'booking', httpOptions);
  }
  BookingsPage(page, limit) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    const pageDetails = `page=${page}&limit=${limit}`;
    return this.http.get(AUTH_API + `booking/pages?${pageDetails}`, httpOptions);
  }
  GetGRNnumber(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'booking/grnNo/' + id, httpOptions);
  }
  GetQrGRNnumber(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'parcel-loading/grnNo/' + id, httpOptions);
  }
  GetQrUnloadGRNnumber(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'parcel-unloading/grnNo/' + id, httpOptions);
  }
  FilterParcelLoading(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-loading/parcel-loding-load', {
      "startDate": value.startDate,
      "endDate": value.endDate,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "pickUpBranch": value.pickUpBranch
    }, httpOptions);
  }
  ParcelLoading(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-loading', {
      "loadingType": value.loadingType,
      "fromBranch": value.fromBranch,
      "toBranch": value.toBranch,
      "vehicalNumber": value.vehicalNumber,
      "driverName": value.driverName,
      "driverNo": value.driverNo,
      "fromBookingDate": value.fromBookingDate,
      "toBookingDate": value.toBookingDate,
      "fromCity": value.fromCity,
      // "userName": value.userName,
      'senderName': value.senderName,
      "toCity": value.toCity,
      "grnNo": value.grnNo,
      "lrNumber": value.lrNumber
    }, httpOptions);
  }
  GetParcelLodingData() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'parcel-loading', httpOptions);
  }
  VehicleData() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'vehicle', httpOptions);
  }
  FilterParcelUnLoading(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-unloading/parcel-filter-Unloading', {
      "fromDate": value.fromDate,
      "toDate": value.toDate,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "vehicalNumber": value.vehicalNumber,
      "branch": value.branch
    }, httpOptions);
  }
  ParcelUnLoading(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-unloading', {
      "fromBookingDate": value.fromBookingDate,
      "toBookingDate": value.toBookingDate,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "branch": value.branch,
      "vehicalNumber": value.vehicalNumber,
      "grnNo": value.grnNo,
      "lrNumber": value.lrNumber,
      "bookingType": value.bookingType
    }, httpOptions);
  }
  ParcelOfflineReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-loading/parcel-offline-report', {
      "fromDate": value.fromDate,
      "toDate": value.toDate,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "fromBranch": value.fromBranch,
      "dropBranch": value.dropBranch
    }, httpOptions);
  }
  // parcel -branch
  postBranchLoading(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-loading/branch-to-branch-load', {
      "fromBookingDate": value.fromBookingDate,
      "toBookingDate": value.toBookingDate,
      "fromBranch": value.fromBranch
    }, httpOptions);
  }
  BranchtoBranchLoad(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-loading/branch-to-branch-post', {
      "loadingType": value.loadingType,
      "lrNumber": value.lrNumber,
      "grnNo": value.grnNo,
      "fromBookingDate": value.fromBookingDate,
      "toBookingDate": value.toBookingDate,
      "fromBranch": value.fromBranch,
      "toBranch": value.toBranch,
      "vehicalNumber": value.vehicalNumber,
      "remarks": value.remarks
    }, httpOptions);
  }
  //branch to branch unloading apis
  postBranchtobranchUnLoadingFilter(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-unloading/branch-to-branch-unload', {
      "fromLoadingDate": value.fromLoadingDate,
      "toLoadingDate": value.toLoadingDate,
      "fromBranch": value.fromBranch,
      "toBranch": value.toBranch
    }, httpOptions);
  }
  BranchtobranchUnLoading(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-unloading/branch-to-branch-post', {
      "grnNo": value.grnNo,
      "lrNumber": value.lrNumber,
      "fromDate": value.fromDate,
      "toDate": value.toDate,
      "branch": value.branch,
      "unloadBranch": value.unloadBranch,
      "remarks": value.remarks
    }, httpOptions);
  }
  //packages type apis
  packageType(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'multi-router/package-types', {
      "name": value.name
    }, httpOptions);
  }
  GetPAckagesType() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'multi-router/package-types', httpOptions);
  }
  UpdatePackagestype(id, value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'multi-router/package-types/' + id, {
      name: value.name
    }, httpOptions);
  }
  cancelBooking(id, value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/cancelBooking/' + id, {
      refundCharge: value.refundCharge,
      refundAmount: value.refundCharge,
      date: value.date
    }, httpOptions);
  }
  DeletePackagesType(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.delete(AUTH_API + 'multi-router/package-types/' + id, httpOptions);
  }
  //Parcel Vouchers details
  ParcelVouchersDetails(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-loading/offline-parcel-voucher-details', {
      "fromDate": value.fromDate,
      "toDate": value.toDate,
      "vehicalNumber": value.vehicalNumber,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "fromBranch": value.fromBranch
    }, httpOptions);
  }
  GetVouchersListData(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'parcel-loading/vocherNoUnique/' + id, httpOptions);
  }
  // branch/branchUniqueId/HYAM2687
  getbranchId(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'branch/branchUniqueId/' + id, httpOptions);
  }
  ReceivedParcelUpdate(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/delivery-booking', {
      grnNo: value.grnNo,
      receiverName: value.receiverName,
      receiverMobile: value.receiverMobile,
      toPayDeliveredAmount: value.toPayDeliveredAmount
    }, httpOptions);
  }
  //reports Apis
  ParcelBookingReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-booking-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      bookingStatus: value.bookingStatus,
      bookingType: value.bookingType
    }, httpOptions);
  }
  // parcel cancel
  ParcelCancelReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-cancel-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      bookingType: value.bookingType
    }, httpOptions);
  }
  BookingCancel(value, grnNo) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    // Injecting grnNo into the URL dynamically
    return this.http.post(`${AUTH_API}booking/cancelBooking/${grnNo}`,
    // Use template literal to insert grnNo
    {
      refundCharge: value.refundCharge,
      refundAmount: value.refundAmount,
      cancelDate: value.cancelDate,
      cancelByUser: value.cancelByUser,
      cancelBranch: value.cancelBranch,
      cancelCity: value.cancelCity
    }, httpOptions);
  }
  AllParcelBookingReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/all-parcel-booking-report', {
      startDate: value.startDate,
      endDate: value.endDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch,
      bookingStatus: value.bookingStatus,
      vehicalNumber: value.vehicalNumber
    }, httpOptions);
  }
  ParcelReportSno(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-report-serialNo', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity
    }, httpOptions);
  }
  ParcelBookingSummeryReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-booking-summary-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch
    }, httpOptions);
  }
  ParcelBookingMobileNumber(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-booking-mobileNumber', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      mobile: value.mobile,
      reportType: value.reportType,
      bookingType: value.bookingType,
      bookingStatus: value.bookingStatus
    }, httpOptions);
  }
  ParcelBookingRegularCustomer(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/regular-customer-booking', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      name: value.name,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch
    }, httpOptions);
  }
  ParcelBranchWiseReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/branch-Wise-collection-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      pickUpBranch: value.pickUpBranch,
      bookedBy: value.bookedBy
    }, httpOptions);
  }
  ConsolidatedReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-branch-consolidated-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      pickUpBranch: value.pickUpBranch,
      bookedBy: value.bookedBy
    }, httpOptions);
  }
  SenderRecevierGstReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/sender-receiver-gst-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      branchCity: value.branchCity,
      branchName: value.branchName
    }, httpOptions);
  }
  PendingDeliveryStockReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/pending-delivery-stock-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch
    }, httpOptions);
  }
  PendingDeliveryLuggageReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/pending-delivery-luggage-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch,
      bookingType: value.bookingType
    }, httpOptions);
  }
  ParcelReceivedStockReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-received-stock-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch,
      receiverName: value.receiverName
    }, httpOptions);
  }
  DeliveryStockReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/delivered-stock-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch,
      receiverName: value.receiverName
    }, httpOptions);
  }
  DispatchedMemoReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/dispatched-memo-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch,
      vehicalNumber: value.vehicalNumber
    }, httpOptions);
  }
  ParcelIncomingReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-incoming-luggages-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch,
      dropBranch: value.dropBranch
    }, httpOptions);
  }
  PendingDispatchedStockReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/pending-dispatch-stock-report', {
      fromDate: value.fromDate,
      toDate: value.toDate,
      fromCity: value.fromCity,
      toCity: value.toCity,
      pickUpBranch: value.pickUpBranch
    }, httpOptions);
  }
  //parcel dispatched report
  DispatchedReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'parcel-loading/dispatched-stock-report', {
      "fromDate": value.fromDate,
      "toDate": value.toDate,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "fromBranch": value.fromBranch
    }, httpOptions);
  }
  //Credit Party Apis
  createCreditParty(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'credit-parties', {
      "gst": value.gst,
      "country": value.country,
      "state": value.state,
      "city": value.city,
      "code": value.code,
      "name": value.name,
      "email": value.email,
      "phone": value.phone,
      "address": value.address,
      "senderName": value.senderName,
      "senderMobile": value.senderMobile,
      "creditDaysLimit": value.creditDaysLimit,
      "exDate": value.exDate
    }, httpOptions);
  }
  listCreditParties() {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'credit-parties', httpOptions);
  }
  searchCfUser(qry) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + `credit-parties?query=${encodeURIComponent(qry)}`, httpOptions);
  }
  updateCreditParty(id, value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.patch(AUTH_API + 'credit-parties/' + id, {
      "gst": value.gst,
      "state": value.state,
      "city": value.city,
      "code": value.code,
      "name": value.name,
      "email": value.email,
      "phone": value.phone,
      "address": value.address,
      "senderName": value.senderName,
      "senderMobile": value.senderMobile,
      "creditDaysLimit": value.creditDaysLimit,
      "exDate": value.exDate,
      "isActive": value.isActive,
      "isPostPaid": value.isPostPaid
    }, httpOptions);
  }
  deleteCreditParty(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.delete(AUTH_API + 'credit-parties/' + id, httpOptions);
  }
  addCreditPartyCharges(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'credit-party-charges', {
      "agentName": value.agentName,
      "chargeName": value.chargeName,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "charge": value.charge,
      "modeOnPrice": value.modeOnPrice,
      "itemName": value.itemName,
      "dispatchType": value.dispatchType,
      "isActive": value.isActive
    }, httpOptions);
  }
  getCreditPartyCharges(id) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.get(AUTH_API + 'credit-party-charges/' + id, httpOptions);
  }
  //cf master voucher generate apis
  LoadVouchers(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'voucher-generate/credit-voucher-generate', {
      "fromDate": value.fromDate,
      "toDate": value.toDate,
      "senderName": value.senderName
    }, httpOptions);
  }
  VoucherGenerate(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'voucher-generate', {
      grnNo: value.grnNo
    }, httpOptions);
  }
  VoucherDetailsLoad(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'voucher-generate/voucher-details', {
      "fromDate": value.fromDate,
      "toDate": value.toDate,
      "senderName": value.senderName
    }, httpOptions);
  }
  GetVoucherDetails(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'voucher-generate/voucher-details-print', {
      "fromDate": value.fromDate,
      "toDate": value.toDate,
      "senderName": value.senderName
    }, httpOptions);
  }
  GetSearch(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/search-data', value, httpOptions);
  }
  ParcelStatusdateReport(value) {
    const httpOptions = (0,_http_options__WEBPACK_IMPORTED_MODULE_1__.authenticatedOptions)(this.token.getToken());
    return this.http.post(AUTH_API + 'booking/parcel-status-date-difference-report', {
      "endDate": value.endDate,
      "startDate": value.startDate,
      "fromCity": value.fromCity,
      "toCity": value.toCity,
      "bookingStatus": value.bookingStatus
    }, httpOptions);
  }
  static {
    this.ɵfac = function BranchService_Factory(t) {
      return new (t || BranchService)(_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵinject"](_token_service__WEBPACK_IMPORTED_MODULE_2__.TokenService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjectable"]({
      token: BranchService,
      factory: BranchService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 76579:
/*!*****************************************!*\
  !*** ./src/app/service/http-options.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   authenticatedOptions: () => (/* binding */ authenticatedOptions)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/common/http */ 46443);

/** Build headers from the current session, including after a user switches accounts. */
function authenticatedOptions(token) {
  let headers = new _angular_common_http__WEBPACK_IMPORTED_MODULE_0__.HttpHeaders({
    'Content-Type': 'application/json'
  });
  if (token) headers = headers.set('Authorization', `Bearer ${token}`);
  return {
    headers
  };
}

/***/ })

}]);
//# sourceMappingURL=default-src_app_service_branch_service_ts.js.map