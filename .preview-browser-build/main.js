"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["main"],{

/***/ 94114:
/*!***************************************!*\
  !*** ./src/app/app-routing.module.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppRoutingModule: () => (/* binding */ AppRoutingModule)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _service_auth_guard__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./service/auth.guard */ 53949);
/* harmony import */ var _service_cauth_guard_guard__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./service/cauth-guard.guard */ 37002);
/* harmony import */ var _service_company_guard__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./service/company.guard */ 97954);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);






const routes = [{
  path: 'courier-services',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_logistics_logistics-shell_component_ts-src_app_shared_domestic-phone_directive_ts"), __webpack_require__.e("src_app_logistics_workspace_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./logistics/workspace.component */ 9894)).then(m => m.LogisticsWorkspaceComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    section: 'services'
  }
}, {
  path: 'subscription',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_logistics_logistics-shell_component_ts-src_app_shared_domestic-phone_directive_ts"), __webpack_require__.e("src_app_logistics_workspace_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./logistics/workspace.component */ 9894)).then(m => m.LogisticsWorkspaceComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    section: 'subscription'
  }
}, {
  path: 'franchise-allowance',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_logistics_logistics-shell_component_ts-src_app_shared_domestic-phone_directive_ts"), __webpack_require__.e("src_app_logistics_workspace_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./logistics/workspace.component */ 9894)).then(m => m.LogisticsWorkspaceComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    section: 'allowance'
  }
}, {
  path: 'branch-staff',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_logistics_logistics-shell_component_ts-src_app_shared_domestic-phone_directive_ts"), __webpack_require__.e("src_app_logistics_workspace_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./logistics/workspace.component */ 9894)).then(m => m.LogisticsWorkspaceComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard, _service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.branchStaffEntryGuard],
  data: {
    section: 'team',
    roles: ['admin']
  }
}, {
  path: 'workspace',
  redirectTo: 'dashboard',
  pathMatch: 'full'
}, {
  path: 'workspace-booking',
  redirectTo: 'booking',
  pathMatch: 'full'
}, {
  path: 'courier-booking',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_shared_billing_billing_component_ts"), __webpack_require__.e("default-src_app_logistics_logistics-shell_component_ts-src_app_shared_domestic-phone_directive_ts"), __webpack_require__.e("src_app_logistics_shipping-booking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./logistics/shipping-booking.component */ 22713)).then(m => m.ShippingBookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'workspace/dashboard',
  redirectTo: 'dashboard',
  pathMatch: 'full'
}, {
  path: 'workspace/company',
  redirectTo: 'adminprofile',
  pathMatch: 'full'
}, {
  path: 'workspace/branches',
  redirectTo: 'createbranch',
  pathMatch: 'full'
}, {
  path: 'workspace/team',
  redirectTo: 'branch-staff',
  pathMatch: 'full'
}, {
  path: 'workspace/services',
  redirectTo: 'courier-services',
  pathMatch: 'full'
}, {
  path: 'workspace/subscription',
  redirectTo: 'subscription',
  pathMatch: 'full'
}, {
  path: 'workspace/allowance',
  redirectTo: 'franchise-allowance',
  pathMatch: 'full'
}, {
  path: 'workspace/bookings',
  redirectTo: 'gnrnumberstatus',
  pathMatch: 'full'
}, {
  path: 'workspace/operations',
  redirectTo: 'parcelloading',
  pathMatch: 'full'
}, {
  path: 'workspace/reports',
  redirectTo: 'reportsdashboard',
  pathMatch: 'full'
}, {
  path: 'workspace/:section',
  redirectTo: 'profile',
  pathMatch: 'full'
}, {
  path: 'company-register',
  redirectTo: 'signup',
  pathMatch: 'full'
}, {
  path: "login",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_USER_login_login_component_ts-src_app_service_http-options_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./USER/login/login.component */ 2614)).then(m => m.LoginComponent)
}, {
  path: 'clogin',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("common"), __webpack_require__.e("src_app_USER_company-login_company-login_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./USER/company-login/company-login.component */ 30554)).then(m => m.CompanyLoginComponent)
}, {
  path: "",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_USER_login_login_component_ts-src_app_service_http-options_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./USER/login/login.component */ 2614)).then(m => m.LoginComponent)
}, {
  path: "signup",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("src_app_USER_signup_signup_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./USER/signup/signup.component */ 92196)).then(m => m.SignupComponent)
}, {
  path: "dashboard",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_USER_dashboard_dashboard_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./USER/dashboard/dashboard.component */ 92338)).then(m => m.DashboardComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['company_admin', 'admin']
  }
}, {
  path: 'booking',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts"), __webpack_require__.e("default-src_app_shared_billing_billing_component_ts"), __webpack_require__.e("src_app_Branch_parcelbooking_parcelbooking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/parcelbooking/parcelbooking.component */ 35261)).then(m => m.ParcelbookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard, _service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.bookingEntryGuard]
}, {
  path: 'parcelloading',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_shared_route-cities_module_ts-node_modules_file-saver_dist_FileSaver_min_js-n-86fcc7"), __webpack_require__.e("default-src_app_Branch_parcel-loading-data_parcel-loading-data_component_ts"), __webpack_require__.e("src_app_Branch_parcelloading_parcelloading_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/parcelloading/parcelloading.component */ 33781)).then(m => m.ParcelloadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'bookingreport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts"), __webpack_require__.e("default-src_app_Branch_print-grn-number_print-grn-number_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-table_mjs"), __webpack_require__.e("src_app_Branch_booking-report_booking-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/booking-report/booking-report.component */ 22735)).then(m => m.BookingReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'printgrn/:grnNo',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_Branch_print-grn-number_print-grn-number_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/print-grn-number/print-grn-number.component */ 70613)).then(m => m.PrintGrnNumberComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'parcelloadingdata',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_Branch_parcel-loading-data_parcel-loading-data_component_ts"), __webpack_require__.e("src_app_shared_route-cities_module_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/parcel-loading-data/parcel-loading-data.component */ 253)).then(m => m.ParcelLoadingDataComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'cancel-booking',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("src_app_Branch_cancel-booking_cancel-booking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/cancel-booking/cancel-booking.component */ 10535)).then(m => m.CancelBookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'parcelunloading',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_shared_route-cities_module_ts-node_modules_file-saver_dist_FileSaver_min_js-n-86fcc7"), __webpack_require__.e("src_app_Branch_parcel-onloading_parcel-onloading_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/parcel-onloading/parcel-onloading.component */ 94821)).then(m => m.ParcelOnloadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'parcelonloadingdata',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("src_app_Branch_parcel-on-loading-data_parcel-on-loading-data_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/parcel-on-loading-data/parcel-on-loading-data.component */ 27677)).then(m => m.ParcelOnLoadingDataComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'profile',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_USER_profile_profile_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./USER/profile/profile.component */ 21622)).then(m => m.ProfileComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'parcel-branch',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_parcel-branch_parcel-branch_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/parcel-branch/parcel-branch.component */ 46617)).then(m => m.ParcelBranchComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'barnchtobranchunloading',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_Branch_brach-to-branch-unloading_brach-to-branch-unloading_component_ts-node_modules_-5426d0")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/brach-to-branch-unloading/brach-to-branch-unloading.component */ 78965)).then(m => m.BrachToBranchUnloadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'addpackagestype',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_Branch_add-packages-type_add-packages-type_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/add-packages-type/add-packages-type.component */ 71981)).then(m => m.AddPackagesTypeComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'searchgrn',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Widgets/search-grn-number/search-grn-number.component */ 12655)).then(m => m.SearchGrnNumberComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'gnrnumberstatus',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_filter-grn_filter-grn_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/filter-grn/filter-grn.component */ 88479)).then(m => m.FilterGrnComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'printvouchersdata/:vocherNoUnique',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("src_app_Branch_print-voucherslist-data_print-voucherslist-data_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/print-voucherslist-data/print-voucherslist-data.component */ 71897)).then(m => m.PrintVoucherslistDataComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'voucherslistoffline',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_voucer-offline-list_voucer-offline-list_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/voucer-offline-list/voucer-offline-list.component */ 73617)).then(m => m.VoucerOfflineListComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'addpackagetype',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_Branch_add-packages-type_add-packages-type_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/add-packages-type/add-packages-type.component */ 71981)).then(m => m.AddPackagesTypeComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'parcel-delivery',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("src_app_Branch_parcel-delivery_parcel-delivery_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/parcel-delivery/parcel-delivery.component */ 82665)).then(m => m.ParcelDeliveryComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'addcfmaster',
  redirectTo: 'credit-parties/new',
  pathMatch: 'full'
}, {
  path: 'getcfmasterdata',
  redirectTo: 'credit-parties',
  pathMatch: 'full'
}, {
  path: 'credit-parties/new',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Cfmaster_add-cfmaster_add-cfmaster_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Cfmaster/add-cfmaster/add-cfmaster.component */ 1829)).then(m => m.AddCreditPartyComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'credit-parties',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("src_app_Branch_Cfmaster_get-cfmaster-data_get-cfmaster-data_component_ts-node_modules_primeng-286f30")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Cfmaster/get-cfmaster-data/get-cfmaster-data.component */ 56073)).then(m => m.CreditPartiesComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'creditvouchergenerate',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Cfmaster_credit-voucher-generate_credit-voucher-generate_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Cfmaster/credit-voucher-generate/credit-voucher-generate.component */ 56821)).then(m => m.CreditVoucherGenerateComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'voucherdetailscf',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Cfmaster_voucher-details-cfmaster_voucher-details-cfmaster_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Cfmaster/voucher-details-cfmaster/voucher-details-cfmaster.component */ 2113)).then(m => m.CreditVoucherDetailsComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'voucher-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Cfmaster_vocher-details-report_vocher-details-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Cfmaster/vocher-details-report/vocher-details-report.component */ 46817)).then(m => m.VocherDetailsReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'dispatchedreport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_dispatched-report_dispatched-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/dispatched-report/dispatched-report.component */ 15233)).then(m => m.DispatchedReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'reportsdashboard',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_branch-reports-dashboard_branch-reports-dashboard_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/branch-reports-dashboard/branch-reports-dashboard.component */ 24677)).then(m => m.BranchReportsDashboardComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'regularcustmer',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_regularcustomer-booking_regularcustomer-booking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/regularcustomer-booking/regularcustomer-booking.component */ 91729)).then(m => m.RegularcustomerBookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'bookingserial',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_Branch_Reports_parcelbooking-serialno_parcelbooking-serialno_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcelbooking-serialno/parcelbooking-serialno.component */ 3095)).then(m => m.ParcelbookingSerialnoComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'reports',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_Branch_Reports_parcel-booking-report_parcel-booking-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-booking-report/parcel-booking-report.component */ 38353)).then(m => m.ParcelBookingReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'allpercelbooking',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_Branch_Reports_all-parcel-booking-report_all-parcel-booking-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/all-parcel-booking-report/all-parcel-booking-report.component */ 60793)).then(m => m.AllParcelBookingReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'bookingmobile',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_parcel-booking-mobile_parcel-booking-mobile_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-booking-mobile/parcel-booking-mobile.component */ 95697)).then(m => m.ParcelBookingMobileComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'cancelreport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_parcel-cancel_parcel-cancel_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-cancel/parcel-cancel.component */ 43813)).then(m => m.ParcelCancelComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'bookingsummary',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_parcel-booking-summary_parcel-booking-summary_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-booking-summary/parcel-booking-summary.component */ 59551)).then(m => m.ParcelBookingSummaryComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'collectionreport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_collection-report_collection-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/collection-report/collection-report.component */ 4109)).then(m => m.CollectionReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'Consolidate',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_consolidated_consolidated_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/consolidated/consolidated.component */ 29117)).then(m => m.ConsolidatedComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'gdtreport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_gst-report_gst-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/gst-report/gst-report.component */ 90021)).then(m => m.GstReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'gstdata',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("src_app_Branch_Reports_gst-data_gst-data_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/gst-data/gst-data.component */ 12393)).then(m => m.GstDataComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'pending-delivery',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_pending-delivery-stock-report_pending-delivery-stock-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/pending-delivery-stock-report/pending-delivery-stock-report.component */ 47505)).then(m => m.PendingDeliveryStockReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'collectiondata',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_collection-data_collection-data_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/collection-data/collection-data.component */ 33285)).then(m => m.CollectionDataComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'parcelstatusdate',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_parcel-status-date-different_parcel-status-date-different_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-status-date-different/parcel-status-date-different.component */ 47193)).then(m => m.ParcelStatusDateDifferentComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'datereport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_status-date-report_status-date-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/status-date-report/status-date-report.component */ 25851)).then(m => m.StatusDateReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'devliveryreport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_delivery-stock-report_delivery-stock-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/delivery-stock-report/delivery-stock-report.component */ 90349)).then(m => m.DeliveryStockReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'pendingluggage',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_pending-delivery-luggage-report_pending-delivery-luggage-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/pending-delivery-luggage-report/pending-delivery-luggage-report.component */ 87337)).then(m => m.PendingDeliveryLuggageReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'receivedstock-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_parcel-received-stock-report_parcel-received-stock-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-received-stock-report/parcel-received-stock-report.component */ 69009)).then(m => m.ParcelReceivedStockReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'incoming-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_parcel-incoming-luggages-report_parcel-incoming-luggages-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-incoming-luggages-report/parcel-incoming-luggages-report.component */ 74725)).then(m => m.ParcelIncomingLuggagesReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'parcelincomingreport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_parcel-incoming-report_parcel-incoming-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-incoming-report/parcel-incoming-report.component */ 29721)).then(m => m.ParcelIncomingReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'dispacthed-memo-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_dispatched-memo-report_dispatched-memo-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/dispatched-memo-report/dispatched-memo-report.component */ 37281)).then(m => m.DispatchedMemoReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'pending-dispatchedStock-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_pending-dispatched-stock-report_pending-dispatched-stock-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/pending-dispatched-stock-report/pending-dispatched-stock-report.component */ 1261)).then(m => m.PendingDispatchedStockReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'parcelloading-offlinereport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("common"), __webpack_require__.e("src_app_Branch_Reports_parcel-loading-offline-report_parcel-loading-offline-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/parcel-loading-offline-report/parcel-loading-offline-report.component */ 34909)).then(m => m.ParcelLoadingOfflineReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'dispatched-stock-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("src_app_Branch_Reports_dispatched-stock-report_dispatched-stock-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/dispatched-stock-report/dispatched-stock-report.component */ 14609)).then(m => m.DispatchedStockReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'report-delivery',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_Reports_report-delivery_report-delivery_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/Reports/report-delivery/report-delivery.component */ 78657)).then(m => m.ReportDeliveryComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard]
}, {
  path: 'create-admin',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_USER_company-workspace_company-workspace_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./USER/company-workspace/company-workspace.component */ 86362)).then(m => m.CompanyWorkspaceComponent),
  canActivate: [_service_company_guard__WEBPACK_IMPORTED_MODULE_2__.companyGuard]
}, {
  path: 'createemployee',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_pages_Admin_create-employee_create-employee_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/Admin/create-employee/create-employee.component */ 24639)).then(m => m.CreateEmployeeComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['company_admin']
  }
}, {
  path: 'createbranch',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("src_app_pages_Admin_create-branch_create-branch_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/Admin/create-branch/create-branch.component */ 77143)).then(m => m.CreateBranchComponent),
  canActivate: [_service_cauth_guard_guard__WEBPACK_IMPORTED_MODULE_1__.cauthGuardGuard],
  data: {
    roles: ['company_admin']
  }
}, {
  path: 'adminprofile',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("src_app_pages_Admin_admin-profile_admin-profile_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/Admin/admin-profile/admin-profile.component */ 79087)).then(m => m.AdminProfileComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['company_admin']
  }
}, {
  path: 'createvehicle',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_pages_Admin_create-vehicle_create-vehicle_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/Admin/create-vehicle/create-vehicle.component */ 35971)).then(m => m.CreateVehicleComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['company_admin']
  }
}, {
  path: 'createcity',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("src_app_pages_Admin_create-cityname_create-cityname_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/Admin/create-cityname/create-cityname.component */ 42431)).then(m => m.CreateCitynameComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['company_admin']
  }
}, {
  path: 'adddispatchtype',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("src_app_pages_Admin_add-dispatch-type_add-dispatch-type_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/Admin/add-dispatch-type/add-dispatch-type.component */ 81535)).then(m => m.AddDispatchTypeComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['company_admin']
  }
}, {
  path: 'addextracharges',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("src_app_pages_Admin_add-extra-charges_add-extra-charges_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./pages/Admin/add-extra-charges/add-extra-charges.component */ 8043)).then(m => m.AddExtraChargesComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['company_admin']
  }
}, {
  path: 'employee-dashboard',
  redirectTo: 'dashboard',
  pathMatch: 'full'
}, {
  path: 'employee-booking',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts"), __webpack_require__.e("default-src_app_shared_billing_billing_component_ts"), __webpack_require__.e("src_app_empolyee_booking_booking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/booking/booking.component */ 83423)).then(m => m.BookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-loading',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_shared_route-cities_module_ts-node_modules_file-saver_dist_FileSaver_min_js-n-86fcc7"), __webpack_require__.e("src_app_empolyee_loading_loading_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/loading/loading.component */ 4587)).then(m => m.LoadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-unloading',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_shared_route-cities_module_ts-node_modules_file-saver_dist_FileSaver_min_js-n-86fcc7"), __webpack_require__.e("src_app_empolyee_unloading_unloading_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/unloading/unloading.component */ 44671)).then(m => m.UnloadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-branch-loading',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_empolyee_branch-to-branch-loading_branch-to-branch-loading_component_ts-node_modules_-fe33f2")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/branch-to-branch-loading/branch-to-branch-loading.component */ 43945)).then(m => m.BranchToBranchLoadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-parcel-devlivery',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("src_app_Branch_parcel-delivery_parcel-delivery_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/parcel-delivery/parcel-delivery.component */ 82665)).then(m => m.ParcelDeliveryComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-parcel-cancel',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("src_app_Branch_cancel-booking_cancel-booking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/cancel-booking/cancel-booking.component */ 10535)).then(m => m.CancelBookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-status',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_Branch_filter-grn_filter-grn_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/filter-grn/filter-grn.component */ 88479)).then(m => m.FilterGrnComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-branch-unloading',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_empolyee_branch-to-branch-unloading_branch-to-branch-unloading_component_ts-node_modu-5e1ae0")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/branch-to-branch-unloading/branch-to-branch-unloading.component */ 39479)).then(m => m.BranchToBranchUnloadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-voucherdetails',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_voucher-details-list_voucher-details-list_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/voucher-details-list/voucher-details-list.component */ 95629)).then(m => m.VoucherDetailsListComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'todaybooking',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts"), __webpack_require__.e("default-src_app_Branch_print-grn-number_print-grn-number_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-table_mjs"), __webpack_require__.e("src_app_empolyee_Reports_todaybooking_todaybooking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/todaybooking/todaybooking.component */ 93029)).then(m => m.TodaybookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'employee-printgrn/:grnNo',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_Branch_print-grn-number_print-grn-number_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./Branch/print-grn-number/print-grn-number.component */ 70613)).then(m => m.PrintGrnNumberComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'collection-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_collectionreport_collectionreport_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/collectionreport/collectionreport.component */ 15025)).then(m => m.CollectionreportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'conslidated-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_conslidated-report_conslidated-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/conslidated-report/conslidated-report.component */ 14683)).then(m => m.ConslidatedReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'parcel-status',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_report-status-date_report-status-date_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/report-status-date/report-status-date.component */ 24489)).then(m => m.ReportStatusDateComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'pending-deliverystock',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_pendingdelivery-stock_pendingdelivery-stock_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/pendingdelivery-stock/pendingdelivery-stock.component */ 36767)).then(m => m.PendingdeliveryStockComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'pending-luggage',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_pendingdevlivery-luggagereport_pendingdevlivery-luggagereport_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/pendingdevlivery-luggagereport/pendingdevlivery-luggagereport.component */ 72737)).then(m => m.PendingdevliveryLuggagereportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'dispacthedstock-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_dispatchedstock-report_dispatchedstock-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/dispatchedstock-report/dispatchedstock-report.component */ 83606)).then(m => m.DispatchedstockReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'received-stock',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_receivedstock-report_receivedstock-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/receivedstock-report/receivedstock-report.component */ 23949)).then(m => m.ReceivedstockReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'deliverystock-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_delivery-report_delivery-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/delivery-report/delivery-report.component */ 50943)).then(m => m.DeliveryReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'pendingdispached-stock-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_pendingdispacthedstock-report_pendingdispacthedstock-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/pendingdispacthedstock-report/pendingdispacthedstock-report.component */ 78755)).then(m => m.PendingdispacthedstockReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'memo-stock-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_disptched-memo-report_disptched-memo-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/disptched-memo-report/disptched-memo-report.component */ 29123)).then(m => m.DisptchedMemoReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'incomingreport',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_incoming-report_incoming-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/incoming-report/incoming-report.component */ 81475)).then(m => m.IncomingReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'dashboard-report',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_empolyee_Reports_dashboard-report_dashboard-report_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./empolyee/Reports/dashboard-report/dashboard-report.component */ 2371)).then(m => m.DashboardReportComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['staff']
  }
}, {
  path: 'sub-booking',
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-src_app_service_admin_service_ts"), __webpack_require__.e("default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts"), __webpack_require__.e("default-src_app_shared_billing_billing_component_ts"), __webpack_require__.e("src_app_SubAdmin_sub-booking_sub-booking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/sub-booking/sub-booking.component */ 4704)).then(m => m.SubBookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-loading",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_shared_route-cities_module_ts-node_modules_file-saver_dist_FileSaver_min_js-n-86fcc7"), __webpack_require__.e("src_app_SubAdmin_sub-loading_sub-loading_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/sub-loading/sub-loading.component */ 76460)).then(m => m.SubLoadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-unloading",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-src_app_shared_route-cities_module_ts-node_modules_file-saver_dist_FileSaver_min_js-n-86fcc7"), __webpack_require__.e("src_app_SubAdmin_sub-unloading_sub-unloading_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/sub-unloading/sub-unloading.component */ 72004)).then(m => m.SubUnloadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-branch-loading",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_SubAdmin_sub-branch-to-branch-loading_sub-branch-to-branch-loading_component_ts-node_-537e9c")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/sub-branch-to-branch-loading/sub-branch-to-branch-loading.component */ 22748)).then(m => m.SubBranchToBranchLoadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-branch-unloading",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-toast_mjs"), __webpack_require__.e("src_app_SubAdmin_sub-branch-to-branch-unloading_sub-branch-to-branch-unloading_component_ts-n-4b3b3c")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/sub-branch-to-branch-unloading/sub-branch-to-branch-unloading.component */ 27022)).then(m => m.SubBranchToBranchUnloadingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-parcelvoucher-details",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_parcel-voucher-details_parcel-voucher-details_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/parcel-voucher-details/parcel-voucher-details.component */ 82652)).then(m => m.ParcelVoucherDetailsComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-todaybooking",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-ripple_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-dialog_mjs"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-button_mjs"), __webpack_require__.e("default-src_app_Branch_Widgets_search-grn-number_search-grn-number_component_ts"), __webpack_require__.e("default-src_app_Branch_print-grn-number_print-grn-number_component_ts"), __webpack_require__.e("default-node_modules_primeng_fesm2022_primeng-table_mjs"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-todaybooking_sub-todaybooking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-todaybooking/sub-todaybooking.component */ 68596)).then(m => m.SubTodaybookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-dashboard",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-dashboard-booking_sub-dashboard-booking_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-dashboard-booking/sub-dashboard-booking.component */ 11380)).then(m => m.SubDashboardBookingComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-collection",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-collection_sub-collection_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-collection/sub-collection.component */ 47572)).then(m => m.SubCollectionComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-consolidate",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_consolidate_consolidate_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/consolidate/consolidate.component */ 35816)).then(m => m.ConsolidateComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-datedifferent",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-status-date-different_sub-status-date-different_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-status-date-different/sub-status-date-different.component */ 64664)).then(m => m.SubStatusDateDifferentComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-pendingdelivery",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-pending-delivery-stock_sub-pending-delivery-stock_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-pending-delivery-stock/sub-pending-delivery-stock.component */ 43994)).then(m => m.SubPendingDeliveryStockComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-pendingluaggage",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-pending-delivery-luggage_sub-pending-delivery-luggage_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-pending-delivery-luggage/sub-pending-delivery-luggage.component */ 93706)).then(m => m.SubPendingDeliveryLuggageComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-dispatched",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-dispatched-stock_sub-dispatched-stock_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-dispatched-stock/sub-dispatched-stock.component */ 62308)).then(m => m.SubDispatchedStockComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-received",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-received-stock_sub-received-stock_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-received-stock/sub-received-stock.component */ 37884)).then(m => m.SubReceivedStockComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-deliverystock",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-delivery-stock_sub-delivery-stock_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-delivery-stock/sub-delivery-stock.component */ 68542)).then(m => m.SubDeliveryStockComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-pendingdispatch",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-pending-dispatch-stock_sub-pending-dispatch-stock_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-pending-dispatch-stock/sub-pending-dispatch-stock.component */ 29190)).then(m => m.SubPendingDispatchStockComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-memo-dispathed",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-memo-dispatched_sub-memo-dispatched_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-memo-dispatched/sub-memo-dispatched.component */ 15488)).then(m => m.SubMemoDispatchedComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: "sub-incoming-luggage",
  loadComponent: () => Promise.all(/*! import() */[__webpack_require__.e("default-node_modules_angular_forms_fesm2022_forms_mjs"), __webpack_require__.e("default-src_app_service_branch_service_ts"), __webpack_require__.e("default-src_app_USER_header_header_component_ts"), __webpack_require__.e("src_app_SubAdmin_Reports_sub-incoming-luggage_sub-incoming-luggage_component_ts")]).then(__webpack_require__.bind(__webpack_require__, /*! ./SubAdmin/Reports/sub-incoming-luggage/sub-incoming-luggage.component */ 74242)).then(m => m.SubIncomingLuggageComponent),
  canActivate: [_service_auth_guard__WEBPACK_IMPORTED_MODULE_0__.authGuard],
  data: {
    roles: ['admin']
  }
}, {
  path: '**',
  redirectTo: 'login'
}];
class AppRoutingModule {
  static {
    this.ɵfac = function AppRoutingModule_Factory(t) {
      return new (t || AppRoutingModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineNgModule"]({
      type: AppRoutingModule
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineInjector"]({
      imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule.forRoot(routes, {
        anchorScrolling: 'enabled'
      }), _angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsetNgModuleScope"](AppRoutingModule, {
    imports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule],
    exports: [_angular_router__WEBPACK_IMPORTED_MODULE_4__.RouterModule]
  });
})();

/***/ }),

/***/ 20092:
/*!**********************************!*\
  !*** ./src/app/app.component.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppComponent: () => (/* binding */ AppComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/router */ 95072);


class AppComponent {
  constructor(router) {
    this.router = router;
    this.title = 'CargoNest';
  }
  get isPrintView() {
    return /(?:^|\/)[^/]*print[^/]*(?:\/|$)/i.test(this.router.url.split('?')[0]);
  }
  get isLogistics() {
    const path = this.router.url.split(/[?#]/)[0].replace(/\/+$/, "");
    return path !== "/workspace/bookings" && /^\/workspace(?:[\/-]|$)/.test(path);
  }
  get isWorkspace() {
    const route = this.router.url.split('?')[0].replace(/\/+$/, '');
    return !this.isPrintView && !this.isLogistics && !['', '/login', '/clogin', '/signup', '/company-register'].includes(route);
  }
  static {
    this.ɵfac = function AppComponent_Factory(t) {
      return new (t || AppComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_1__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: AppComponent,
      selectors: [["app-root"]],
      hostVars: 4,
      hostBindings: function AppComponent_HostBindings(rf, ctx) {
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("cargo-workspace", ctx.isWorkspace)("cargo-print-view", ctx.isPrintView);
        }
      },
      decls: 1,
      vars: 0,
      template: function AppComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](0, "router-outlet");
        }
      },
      dependencies: [_angular_router__WEBPACK_IMPORTED_MODULE_1__.RouterOutlet],
      styles: ["/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbXSwibmFtZXMiOltdLCJtYXBwaW5ncyI6IiIsInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 50635:
/*!*******************************!*\
  !*** ./src/app/app.module.ts ***!
  \*******************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   AppModule: () => (/* binding */ AppModule)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var _service_report_interceptor__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./service/report.interceptor */ 27259);
/* harmony import */ var _service_inter_interceptor__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./service/inter.interceptor */ 62841);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/platform-browser */ 80436);
/* harmony import */ var _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/platform-browser/animations */ 43835);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_9__ = __webpack_require__(/*! ngx-toastr */ 54285);
/* harmony import */ var primeng_api__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! primeng/api */ 17780);
/* harmony import */ var _app_routing_module__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ./app-routing.module */ 94114);
/* harmony import */ var _app_component__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! ./app.component */ 20092);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/core */ 37580);












class AppModule {
  static {
    this.ɵfac = function AppModule_Factory(t) {
      return new (t || AppModule)();
    };
  }
  static {
    this.ɵmod = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineNgModule"]({
      type: AppModule,
      bootstrap: [_app_component__WEBPACK_IMPORTED_MODULE_3__.AppComponent]
    });
  }
  static {
    this.ɵinj = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵdefineInjector"]({
      providers: [primeng_api__WEBPACK_IMPORTED_MODULE_5__.MessageService, {
        provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_6__.HTTP_INTERCEPTORS,
        useClass: _service_inter_interceptor__WEBPACK_IMPORTED_MODULE_1__.InterInterceptor,
        multi: true
      }, {
        provide: _angular_common_http__WEBPACK_IMPORTED_MODULE_6__.HTTP_INTERCEPTORS,
        useClass: _service_report_interceptor__WEBPACK_IMPORTED_MODULE_0__.ReportInterceptor,
        multi: true
      }],
      imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_7__.BrowserModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_8__.BrowserAnimationsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_6__.HttpClientModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_2__.AppRoutingModule, ngx_toastr__WEBPACK_IMPORTED_MODULE_9__.ToastrModule.forRoot({
        positionClass: 'toast-top-right',
        timeOut: 3000,
        closeButton: true,
        progressBar: true,
        preventDuplicates: true
      })]
    });
  }
}
(function () {
  (typeof ngJitMode === "undefined" || ngJitMode) && _angular_core__WEBPACK_IMPORTED_MODULE_4__["ɵɵsetNgModuleScope"](AppModule, {
    declarations: [_app_component__WEBPACK_IMPORTED_MODULE_3__.AppComponent],
    imports: [_angular_platform_browser__WEBPACK_IMPORTED_MODULE_7__.BrowserModule, _angular_platform_browser_animations__WEBPACK_IMPORTED_MODULE_8__.BrowserAnimationsModule, _angular_common_http__WEBPACK_IMPORTED_MODULE_6__.HttpClientModule, _app_routing_module__WEBPACK_IMPORTED_MODULE_2__.AppRoutingModule, ngx_toastr__WEBPACK_IMPORTED_MODULE_9__.ToastrModule]
  });
})();

/***/ }),

/***/ 53949:
/*!***************************************!*\
  !*** ./src/app/service/auth.guard.ts ***!
  \***************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   authGuard: () => (/* binding */ authGuard),
/* harmony export */   bookingEntryGuard: () => (/* binding */ bookingEntryGuard),
/* harmony export */   branchStaffEntryGuard: () => (/* binding */ branchStaffEntryGuard)
/* harmony export */ });
/* harmony import */ var _roles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./roles */ 8435);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _token_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./token.service */ 37074);




const authGuard = route => {
  const tokenService = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_token_service__WEBPACK_IMPORTED_MODULE_1__.TokenService);
  const router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router);
  if (!tokenService.isLogged()) return router.createUrlTree(['/login']);
  const path = route.routeConfig?.path || '';
  if (['dashboard', 'employee-dashboard'].includes(path) && tokenService.getRole() === 'staff') {
    return router.createUrlTree(['/booking']);
  }
  const roles = route.data['roles'];
  const role = tokenService.getRole();
  return tokenService.canAccessRoute('/' + (route.routeConfig?.path || '')) && (!roles || tokenService.isAdmin() || role !== null && roles.some(r => (0,_roles__WEBPACK_IMPORTED_MODULE_0__.normalizeRole)(r) === role)) ? true : router.createUrlTree(['/profile']);
};
// The shared booking entry opens each role's existing full CRM form.
const bookingEntryGuard = () => {
  const token = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_token_service__WEBPACK_IMPORTED_MODULE_1__.TokenService),
    router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router);
  if (!token.isLogged()) return router.createUrlTree(['/login']);
  if (token.getRole() === 'admin') return router.createUrlTree(['/sub-booking']);
  if (token.getRole() === 'staff') return router.createUrlTree(['/employee-booking']);
  return true;
};
// Company Admin uses the original team form; branch managers keep branch-scoped Staff tools.
const branchStaffEntryGuard = () => {
  const token = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_token_service__WEBPACK_IMPORTED_MODULE_1__.TokenService),
    router = (0,_angular_core__WEBPACK_IMPORTED_MODULE_2__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_3__.Router);
  return token.isAdmin() ? router.createUrlTree(['/createemployee']) : true;
};

/***/ }),

/***/ 37002:
/*!**********************************************!*\
  !*** ./src/app/service/cauth-guard.guard.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   cauthGuardGuard: () => (/* binding */ cauthGuardGuard)
/* harmony export */ });
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _token_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./token.service */ 37074);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);



const cauthGuardGuard = () => {
  return (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_token_service__WEBPACK_IMPORTED_MODULE_0__.TokenService).isLogged() && (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_token_service__WEBPACK_IMPORTED_MODULE_0__.TokenService).isAdmin() ? true : (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router).createUrlTree(['/login']);
};

/***/ }),

/***/ 97954:
/*!******************************************!*\
  !*** ./src/app/service/company.guard.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   companyGuard: () => (/* binding */ companyGuard)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _token_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./token.service */ 37074);



const companyGuard = () => (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_token_service__WEBPACK_IMPORTED_MODULE_0__.TokenService).isCompany() || (0,_angular_core__WEBPACK_IMPORTED_MODULE_1__.inject)(_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router).createUrlTree(['/clogin']);

/***/ }),

/***/ 62841:
/*!**********************************************!*\
  !*** ./src/app/service/inter.interceptor.ts ***!
  \**********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   InterInterceptor: () => (/* binding */ InterInterceptor)
/* harmony export */ });
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _token_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./token.service */ 37074);



class InterInterceptor {
  constructor(token) {
    this.token = token;
  }
  intercept(req, next) {
    const base = src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.baseUrl.replace(/\/+$/, '');
    const isApiRequest = req.url === base || req.url.startsWith(base + '/') || req.url.startsWith(base + '?');
    const token = this.token.getToken();
    const authenticated = isApiRequest && token && !req.headers.has('Authorization') ? req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      }
    }) : req;
    return next.handle(authenticated);
  }
  static {
    this.ɵfac = function InterInterceptor_Factory(t) {
      return new (t || InterInterceptor)(_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵinject"](_token_service__WEBPACK_IMPORTED_MODULE_1__.TokenService));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_2__["ɵɵdefineInjectable"]({
      token: InterInterceptor,
      factory: InterInterceptor.ɵfac
    });
  }
}

/***/ }),

/***/ 52211:
/*!*****************************************!*\
  !*** ./src/app/service/report-pages.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   REPORTS: () => (/* binding */ REPORTS),
/* harmony export */   mergeReportPages: () => (/* binding */ mergeReportPages),
/* harmony export */   nextReportPage: () => (/* binding */ nextReportPage)
/* harmony export */ });
// Detail paths from the backend pagination contract. Summary arrays are preserved.
const REPORTS = {
  "booking/delivery-report": {
    "paths": ["data"],
    "raw": false
  },
  "booking/parcel-booking-report": {
    "paths": ["data.*.bookings"],
    "raw": false
  },
  "booking/all-parcel-booking-report": {
    "paths": ["data.*.bookings"],
    "raw": false
  },
  "booking/parcel-report-serialNo": {
    "paths": ["data.*.bookings"],
    "raw": false
  },
  "booking/parcel-cancel-report": {
    "paths": ["data"],
    "raw": false
  },
  "booking/parcel-booking-summary-report": {
    "paths": ["data"],
    "raw": false
  },
  "booking/parcel-booking-mobileNumber": {
    "paths": ["data"],
    "raw": false
  },
  "booking/regular-customer-booking": {
    "paths": ["data"],
    "raw": false
  },
  "booking/branch-Wise-collection-report": {
    "paths": ["branches"],
    "raw": false
  },
  "booking/collection-summary-report": {
    "paths": ["branches"],
    "raw": false
  },
  "booking/collection-toPay-report": {
    "paths": ["branches"],
    "raw": false
  },
  "booking/all-collection-report": {
    "paths": ["branches"],
    "raw": false
  },
  "booking/booking-typew-ise-collection": {
    "paths": ["data"],
    "raw": false
  },
  "booking/parcel-branch-consolidated-report": {
    "paths": ["data"],
    "raw": false
  },
  "booking/consolidated-report-branch": {
    "paths": ["BookingTypes.*"],
    "raw": false
  },
  "booking/sender-receiver-gst-report": {
    "paths": ["bookings"],
    "raw": false
  },
  "booking/pending-delivery-stock-report": {
    "paths": ["data.formattedBookings"],
    "raw": false
  },
  "booking/parcel-status-date-difference-report": {
    "paths": ["data"],
    "raw": false
  },
  "booking/pending-delivery-luggage-report": {
    "paths": ["data.formattedDeliveries"],
    "raw": false
  },
  "booking/parcel-received-stock-report": {
    "paths": ["data"],
    "raw": false
  },
  "booking/delivered-stock-report": {
    "paths": ["data.deliveries"],
    "raw": false
  },
  "booking/pending-dispatch-stock-report": {
    "paths": ["bookings"],
    "raw": false
  },
  "booking/dispatched-memo-report": {
    "paths": ["data.*"],
    "raw": false
  },
  "booking/parcel-incoming-luggages-report": {
    "paths": ["data"],
    "raw": false
  },
  "booking/sales-summary-branchwise": {
    "paths": ["data"],
    "raw": true
  },
  "booking/summary-report": {
    "paths": ["summary"],
    "raw": false
  },
  "booking/branch-account": {
    "paths": ["branchwise"],
    "raw": false
  },
  "booking/acparty-account": {
    "paths": ["parties"],
    "raw": false
  },
  "booking/status-wise-summary": {
    "paths": ["branchwiseStatus"],
    "raw": false
  },
  "parcel-loading/parcel-loding-load": {
    "paths": ["data"],
    "raw": true
  },
  "parcel-loading/offline-parcel-voucher-details": {
    "paths": ["data"],
    "raw": true
  },
  "parcel-loading/parcel-offline-report": {
    "paths": ["data"],
    "raw": false
  },
  "parcel-loading/parcel-status-report": {
    "paths": ["data"],
    "raw": false
  },
  "parcel-loading/parcel-pending-report": {
    "paths": ["data"],
    "raw": false
  },
  "parcel-loading/branch-to-branch-load": {
    "paths": ["data"],
    "raw": true
  },
  "parcel-loading/dispatched-stock-report": {
    "paths": ["data"],
    "raw": false
  },
  "parcel-unloading/parcel-filter-Unloading": {
    "paths": ["data"],
    "raw": false
  },
  "parcel-unloading/filter": {
    "paths": ["data"],
    "raw": false
  },
  "parcel-unloading/pending-delivery-report": {
    "paths": ["data"],
    "raw": false
  },
  "parcel-unloading/branch-to-branch-unload": {
    "paths": ["data"],
    "raw": true
  },
  "voucher-generate/credit-voucher-generate": {
    "paths": ["data"],
    "raw": true
  },
  "voucher-generate/voucher-details": {
    "paths": ["data"],
    "raw": false
  }
};
function nextReportPage(body, currentPage = body?.pagination?.page ?? 0) {
  const lists = [body?.pagination, ...Object.values(body?.pagination?.sections || {})];
  const pending = lists.filter(p => p?.hasNextPage);
  if (pending.some(p => !Number.isInteger(p.nextPage) || p.nextPage <= currentPage)) {
    throw new Error('Report pagination did not advance');
  }
  const pages = pending.map(p => p.nextPage);
  return pages.length ? Math.min(...pages) : null;
}
function mergePath(before, after, segments) {
  if (!segments.length) return [...(Array.isArray(before) ? before : []), ...(Array.isArray(after) ? after : [])];
  const result = {
    ...before,
    ...after
  };
  const [key, ...rest] = segments;
  for (const child of key === '*' ? [...new Set([...Object.keys(before || {}), ...Object.keys(after || {})])] : [key]) {
    result[child] = mergePath(before?.[child], after?.[child], rest);
  }
  return result;
}
function mergeReportPages(before, after, paths) {
  if (!before) return after;
  let result = {
    ...before,
    ...after
  };
  for (const pattern of paths) {
    const [key, ...rest] = pattern.split('.');
    result[key] = mergePath(before?.[key], after?.[key], rest);
  }
  return result;
}

/***/ }),

/***/ 27259:
/*!***********************************************!*\
  !*** ./src/app/service/report.interceptor.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ReportInterceptor: () => (/* binding */ ReportInterceptor)
/* harmony export */ });
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/common/http */ 46443);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! rxjs */ 51567);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! rxjs */ 70271);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! rxjs */ 98445);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! rxjs */ 59400);
/* harmony import */ var rxjs__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! rxjs */ 49923);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _report_pages__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ./report-pages */ 52211);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_8__ = __webpack_require__(/*! @angular/core */ 37580);





class ReportInterceptor {
  intercept(req, next) {
    const base = src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.baseUrl.replace(/\/+$/, '') + '/';
    const url = req.url.split('?')[0];
    const endpoint = url.startsWith(base) ? url.slice(base.length) : '';
    const config = _report_pages__WEBPACK_IMPORTED_MODULE_1__.REPORTS[endpoint];
    // Explicitly paginated consumers (including the dashboard) keep the API envelope.
    const explicit = req.params.has('page') || req.params.has('limit') || /[?&](page|limit)=/.test(req.url) || req.body?.page !== undefined || req.body?.limit !== undefined;
    if (!config || explicit || !['GET', 'POST'].includes(req.method)) return next.handle(req);
    const fetchPage = page => next.handle(req.clone({
      setParams: {
        page: String(page),
        limit: '100'
      }
    })).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_2__.filter)(event => event instanceof _angular_common_http__WEBPACK_IMPORTED_MODULE_3__.HttpResponse), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(response => {
      (0,_report_pages__WEBPACK_IMPORTED_MODULE_1__.nextReportPage)(response.body, page);
      return response;
    }));
    const paths = endpoint === 'booking/consolidated-report-branch' ? [...config.paths, 'deliverToPayDetails'] : config.paths;
    return fetchPage(1).pipe((0,rxjs__WEBPACK_IMPORTED_MODULE_5__.expand)(response => {
      const page = (0,_report_pages__WEBPACK_IMPORTED_MODULE_1__.nextReportPage)(response.body);
      if (page !== null && page <= response.body?.pagination?.page) throw new Error('Report pagination did not advance');
      return page === null ? rxjs__WEBPACK_IMPORTED_MODULE_6__.EMPTY : fetchPage(page);
    }), (0,rxjs__WEBPACK_IMPORTED_MODULE_7__.reduce)((previous, response) => response.clone({
      body: (0,_report_pages__WEBPACK_IMPORTED_MODULE_1__.mergeReportPages)(previous?.body, response.body, paths)
    }), null), (0,rxjs__WEBPACK_IMPORTED_MODULE_4__.map)(response => {
      if (!response) throw new Error('Empty report response');
      return config.raw ? response.clone({
        body: Array.isArray(response.body) ? response.body : response.body?.data || []
      }) : response;
    }));
  }
  static {
    this.ɵfac = function ReportInterceptor_Factory(t) {
      return new (t || ReportInterceptor)();
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_8__["ɵɵdefineInjectable"]({
      token: ReportInterceptor,
      factory: ReportInterceptor.ɵfac
    });
  }
}

/***/ }),

/***/ 8435:
/*!**********************************!*\
  !*** ./src/app/service/roles.ts ***!
  \**********************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   ROLE_OPTIONS: () => (/* binding */ ROLE_OPTIONS),
/* harmony export */   WORK_PERMISSIONS: () => (/* binding */ WORK_PERMISSIONS),
/* harmony export */   normalizeRole: () => (/* binding */ normalizeRole),
/* harmony export */   permissionsFor: () => (/* binding */ permissionsFor),
/* harmony export */   roleLabel: () => (/* binding */ roleLabel),
/* harmony export */   routePermission: () => (/* binding */ routePermission)
/* harmony export */ });
const ROLE_OPTIONS = [{
  value: 'company_admin',
  label: 'Company Admin'
}, {
  value: 'admin',
  label: 'City Admin'
}, {
  value: 'staff',
  label: 'Staff'
}];
const WORK_PERMISSIONS = [{
  value: 'bookings',
  label: 'Bookings & cancellation'
}, {
  value: 'loading',
  label: 'Loading & dispatch'
}, {
  value: 'delivery',
  label: 'Unloading & delivery'
}, {
  value: 'accounts',
  label: 'Accounts & collections'
}, {
  value: 'reports',
  label: 'Reports'
}];
const aliases = {
  company: 'company_admin',
  superadmin: 'company_admin',
  company_admin: 'company_admin',
  admin: 'admin',
  branch_admin: 'admin',
  subadmin: 'admin',
  staff: 'staff',
  employee: 'staff',
  accountant: 'staff',
  driver: 'staff',
  superviser: 'staff',
  supervisor: 'staff'
};
const normalizeRole = role => Object.prototype.hasOwnProperty.call(aliases, role) ? aliases[role] : null;
const roleLabel = role => ROLE_OPTIONS.find(r => r.value === normalizeRole(role))?.label || 'Staff';
function permissionsFor(user) {
  if (normalizeRole(user?.role) === 'company_admin') return [...WORK_PERMISSIONS.map(p => p.value), 'team', 'settings', 'subscription', 'services', 'branches'];
  if (user?.role === 'employee' || user?.role === 'staff') return WORK_PERMISSIONS.map(p => p.value);
  if (Array.isArray(user?.permissions)) return user.permissions;
  if (normalizeRole(user?.role) === 'admin') return [...WORK_PERMISSIONS.map(p => p.value), 'team'];
  if (user?.role === 'accountant') return ['accounts', 'reports'];
  if (user?.role === 'driver') return ['delivery'];
  if (['superviser', 'supervisor'].includes(user?.role)) return ['loading', 'delivery', 'reports'];
  return ['bookings', 'loading', 'delivery', 'reports'];
}
function routePermission(path) {
  const p = path.toLowerCase().split('?')[0];
  if (p === '/franchise-allowance') return 'reports';
  if (p === '/branch-staff') return 'team';
  if (p === '/courier-services') return null;
  if (['/login', '/clogin', '/signup', '/profile', '/adminprofile', '/aprofile', '/dashboard', '/workspace/dashboard'].includes(p)) return null;
  if (/createemployee|workspace\/team/.test(p)) return 'team';
  if (/createbranch|workspace\/branches/.test(p)) return 'branches';
  if (/create-admin|workspace\/company|createcity|createvehicle|adddispatch|addextra|addpackage/.test(p)) return 'settings';
  if (/subscription/.test(p)) return 'subscription';
  if (/workspace\/services/.test(p)) return null;
  if (/workspace\/allowance/.test(p)) return 'reports';
  if (/credit-parties|cfmaster|voucher|collection|consolidat|account/.test(p)) return 'accounts';
  if (/report|stock|summary|memo|luggage|todaybooking|parcelstatusdate|datedifferent/.test(p)) return 'reports';
  if (/unload|deliver/.test(p)) return 'delivery';
  if (/loading|parcel-branch|branch-loading|workspace\/operations/.test(p)) return 'loading';
  if (/workspace\/bookings|status|grn|gnr|print/.test(p)) return 'shipment-read';
  if (/booking|cancel/.test(p)) return 'bookings';
  return null;
}

/***/ }),

/***/ 37074:
/*!******************************************!*\
  !*** ./src/app/service/token.service.ts ***!
  \******************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   TokenService: () => (/* binding */ TokenService)
/* harmony export */ });
/* harmony import */ var _roles__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./roles */ 8435);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! @angular/router */ 95072);



const TOKEN_KEY = 'auth-token';
const USER_KEY = 'auth-user';
class TokenService {
  constructor(router) {
    this.router = router;
    this.user = null;
    this.getUser(); // Load user if stored (optional)
  }

  saveToken(token) {
    window.localStorage.setItem(TOKEN_KEY, token);
  }
  getToken() {
    return localStorage.getItem(TOKEN_KEY);
  }
  saveUser(user) {
    user = {
      ...user,
      roleVersion: 2
    };
    window.localStorage.setItem(USER_KEY, JSON.stringify(user));
    this.user = user;
  }
  getUser() {
    try {
      this.user = JSON.parse(localStorage.getItem(USER_KEY) || 'null');
      if (this.user && this.user.roleVersion !== 2) {
        const legacy = {
          admin: 'company_admin',
          superadmin: 'company_admin',
          subadmin: 'admin',
          branch_admin: 'admin',
          employee: 'staff',
          company: 'company_admin'
        };
        this.user = {
          ...this.user,
          role: legacy[this.user.role] || this.user.role,
          roleVersion: 2
        };
        localStorage.setItem(USER_KEY, JSON.stringify(this.user));
      }
    } catch (error) {
      console.error('Invalid JSON format in localStorage:', error);
      this.user = null;
    }
    return this.user;
  }
  getRole() {
    const user = this.getUser();
    return user ? (0,_roles__WEBPACK_IMPORTED_MODULE_0__.normalizeRole)(user.role) : null;
  }
  roleLabel(role) {
    return (0,_roles__WEBPACK_IMPORTED_MODULE_0__.roleLabel)(role);
  }
  permissions() {
    return (0,_roles__WEBPACK_IMPORTED_MODULE_0__.permissionsFor)(this.getUser());
  }
  can(permission) {
    return this.permissions().includes(permission);
  }
  canAccessRoute(path) {
    if (['/dashboard', '/employee-dashboard', '/workspace/dashboard'].includes(path.split('?')[0])) return ['company_admin', 'admin'].includes(this.getRole() || '');
    if (this.isAdmin()) return true;
    if (path.startsWith('/workspace/operations')) return this.can('loading') || this.can('delivery');
    const required = (0,_roles__WEBPACK_IMPORTED_MODULE_0__.routePermission)(path);
    return !required || (required === 'shipment-read' ? ['bookings', 'loading', 'delivery', 'reports', 'accounts'].some(p => this.can(p)) : this.can(required));
  }
  isLogged() {
    return !!this.getToken(); // Only checks token now
  }

  isCompany() {
    try {
      const payload = JSON.parse(atob((this.getToken() || '').split('.')[1].replace(/-/g, '+').replace(/_/g, '/')));
      return payload.role === 'company' && payload.exp * 1000 > Date.now();
    } catch {
      return false;
    }
  }
  isAdmin() {
    return this.getRole() === 'company_admin';
  }
  isSubAdmin() {
    return this.getRole() === 'admin';
  }
  isEmployee() {
    return this.getRole() === 'staff';
  }
  isAccountant() {
    return this.getRole() === 'accountant';
  }
  isSuperviser() {
    return this.getRole() === 'superviser';
  }
  isDriver() {
    return this.getRole() === 'driver';
  }
  signOut() {
    const loginPath = this.isCompany() ? '/clogin' : '/login';
    this.user = null;
    window.localStorage.removeItem(TOKEN_KEY);
    window.localStorage.removeItem(USER_KEY);
    this.router.navigate([loginPath]);
  }
  static {
    this.ɵfac = function TokenService_Factory(t) {
      return new (t || TokenService)(_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵinject"](_angular_router__WEBPACK_IMPORTED_MODULE_2__.Router));
    };
  }
  static {
    this.ɵprov = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_1__["ɵɵdefineInjectable"]({
      token: TokenService,
      factory: TokenService.ɵfac,
      providedIn: 'root'
    });
  }
}

/***/ }),

/***/ 45312:
/*!*****************************************!*\
  !*** ./src/environments/environment.ts ***!
  \*****************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   environment: () => (/* binding */ environment)
/* harmony export */ });
const environment = {
  baseUrl: 'http://localhost:4000'
};

/***/ }),

/***/ 84429:
/*!*********************!*\
  !*** ./src/main.ts ***!
  \*********************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony import */ var _angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! @angular/platform-browser */ 80436);
/* harmony import */ var _app_app_module__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! ./app/app.module */ 50635);


_angular_platform_browser__WEBPACK_IMPORTED_MODULE_1__.platformBrowser().bootstrapModule(_app_app_module__WEBPACK_IMPORTED_MODULE_0__.AppModule).catch(err => console.error(err));

/***/ })

},
/******/ __webpack_require__ => { // webpackRuntimeModules
/******/ var __webpack_exec__ = (moduleId) => (__webpack_require__(__webpack_require__.s = moduleId))
/******/ __webpack_require__.O(0, ["vendor"], () => (__webpack_exec__(84429)));
/******/ var __webpack_exports__ = __webpack_require__.O();
/******/ }
]);
//# sourceMappingURL=main.js.map