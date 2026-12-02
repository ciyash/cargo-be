"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_USER_login_login_component_ts-src_app_service_http-options_ts"],{

/***/ 2614:
/*!***********************************************!*\
  !*** ./src/app/USER/login/login.component.ts ***!
  \***********************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   LoginComponent: () => (/* binding */ LoginComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var src_app_service_auth_service__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/app/service/auth.service */ 37355);
/* harmony import */ var src_app_service_token_service__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! src/app/service/token.service */ 37074);
/* harmony import */ var src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! src/app/service/admin.service */ 95832);
/* harmony import */ var ngx_toastr__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! ngx-toastr */ 54285);












function LoginComponent_p_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Company registered. Use Company login to complete setup.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LoginComponent_small_15_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "small", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, "Enter an email address or a 10-digit mobile number.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LoginComponent_div_34_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "div", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
}
function LoginComponent_form_43_Template(rf, ctx) {
  if (rf & 1) {
    const _r6 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "form", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngSubmit", function LoginComponent_form_43_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r6);
      const ctx_r5 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r5.forgotpassword());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 35)(2, "label", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Enter your email");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "input", 37);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "button", 38);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](6, "Send OTP");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx_r3.form1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](5);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r3.form1.invalid);
  }
}
function LoginComponent_form_44_Template(rf, ctx) {
  if (rf & 1) {
    const _r8 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "form", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngSubmit", function LoginComponent_form_44_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r8);
      const ctx_r7 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r7.resetpassword());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 35)(2, "label", 36);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Email");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "input", 39);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "div", 35)(6, "label", 40);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Enter OTP");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](8, "input", 41);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "div", 35)(10, "label", 42);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "New Password");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](12, "input", 43);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "button", 44);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14, "Reset Password");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
  }
  if (rf & 2) {
    const ctx_r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx_r4.form2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r4.form2.invalid);
  }
}
class LoginComponent {
  constructor(route, fb, authService, token, router, api, toast) {
    this.route = route;
    this.fb = fb;
    this.authService = authService;
    this.token = token;
    this.router = router;
    this.api = api;
    this.toast = toast;
    this.registered = false;
    this.otpFormVisible = false;
    this.errorMessage = '';
    this.isLoggedIn = false;
    this.isLoading = false; // Spinner flag
    this.form1 = this.fb.group({
      email: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.email]]
    });
    this.form2 = this.fb.group({
      email: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      otp: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      newPassword: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required]
    });
  }
  ngOnInit() {
    this.registered = this.route.snapshot.queryParamMap.get('registered') === '1';
    this.form = this.fb.group({
      identifier: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.pattern(/^\s*(?:\d{10}|[^\s@]+@[^\s@]+\.[^\s@]+)\s*$/)]],
      password: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required]
    });
  }
  onSubmit() {
    if (this.isLoading) return;
    if (this.form.invalid) {
      this.errorMessage = 'Please fill in all required fields';
      return;
    }
    const {
      identifier,
      password
    } = this.form.value;
    this.isLoading = true;
    this.authService.login(identifier, password, this.route.snapshot.queryParamMap.get('companyId') || undefined).subscribe({
      next: response => {
        this.token.saveToken(response.token);
        const user = {
          role: response.role,
          permissions: response.permissions,
          accountType: response.accountType,
          company: response.company,
          location: response.location || null,
          branchName: response.branchName || null,
          branchLocation: response.branchLocation || null
        };
        this.token.saveUser(user);
        const role = response.role ?? 'guest';
        this.router.navigate([this.getNavigationPath(role)]);
        this.toast.success(response?.message);
      },
      error: error => {
        const message = error?.error?.message || 'Login failed. Please try again.';
        this.toast.error(message);
        this.errorMessage = message;
        this.isLoading = false;
      },
      complete: () => {
        this.isLoading = false;
      }
    });
  }
  // /
  getNavigationPath(_role) {
    return ['company_admin', 'admin'].includes(this.token.getRole() || '') ? '/dashboard' : this.token.can('bookings') ? '/booking' : '/profile';
  }
  forgotpassword() {
    const payload = {
      email: this.form1.value.email
    };
    this.api.Forgotemailentry(payload).subscribe({
      next: () => {
        alert('OTP Mail sent successfully!');
        this.form2.patchValue({
          email: this.form1.value.email
        });
        this.otpFormVisible = true;
      },
      error: () => {
        alert('Incorrect Mail. Please try again.');
      }
    });
  }
  resetpassword() {
    const payload = {
      email: this.form2.value.email,
      otp: this.form2.value.otp,
      newPassword: this.form2.value.newPassword
    };
    this.api.resetPassword(payload).subscribe({
      next: () => {
        alert('Password Reset Successfully!');
        this.closeModal();
        this.otpFormVisible = false;
        this.form1.reset();
        this.form2.reset();
      },
      error: () => {
        alert('Password Reset Failed. Please try again.');
      }
    });
  }
  closeModal() {
    const modal = document.getElementById('forgotPasswordModal');
    if (modal) {
      modal.classList.remove('show');
      modal.setAttribute('aria-hidden', 'true');
      document.body.classList.remove('modal-open');
      document.querySelector('.modal-backdrop')?.remove();
    }
  }
  static {
    this.ɵfac = function LoginComponent_Factory(t) {
      return new (t || LoginComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.ActivatedRoute), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_service_auth_service__WEBPACK_IMPORTED_MODULE_0__.AuthService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_service_token_service__WEBPACK_IMPORTED_MODULE_1__.TokenService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_5__.Router), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](src_app_service_admin_service__WEBPACK_IMPORTED_MODULE_2__.AdminService), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](ngx_toastr__WEBPACK_IMPORTED_MODULE_6__.ToastrService));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: LoginComponent,
      selectors: [["app-login"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
      decls: 45,
      vars: 7,
      consts: [[1, "auth-page"], [1, "login-container"], [1, "left-side"], ["src", "assets/login.png", "alt", "Delivery Image"], [1, "right-side"], ["src", "assets/tittlelogo.svg", "alt", "CargoNest", 1, "tenant-logo"], [1, "welcome-text"], ["role", "status", 4, "ngIf"], [3, "formGroup", "ngSubmit"], ["for", "team-login-identifier", 1, "form-label"], [1, "input-group"], [1, "fas", "fa-user"], ["id", "team-login-identifier", "type", "text", "formControlName", "identifier", "autocomplete", "username", "autocapitalize", "none", "placeholder", "Email or mobile number"], ["class", "text-danger", "role", "alert", 4, "ngIf"], [1, "form-label", "mt-3"], [1, "fas", "fa-lock"], ["type", "password", "formControlName", "password", "autocomplete", "current-password", "placeholder", "Password"], ["data-bs-toggle", "modal", "data-bs-target", "#forgotPasswordModal", 1, "forgot-password"], ["type", "submit", 1, "btn", "btn-login", 3, "disabled"], ["aria-label", "Company accounts", 1, "auth-links"], ["routerLink", "/signup"], ["routerLink", "/clogin", 1, "company-entry"], ["class", "loader-overlay", 4, "ngIf"], ["id", "forgotPasswordModal", "tabindex", "-1", "aria-labelledby", "forgotPasswordModalLabel", "aria-hidden", "true", 1, "modal", "fade"], [1, "modal-dialog"], [1, "modal-content"], [1, "modal-header"], ["id", "forgotPasswordModalLabel", 1, "modal-title"], ["type", "button", "data-bs-dismiss", "modal", "aria-label", "Close", 1, "btn-close"], [1, "modal-body"], [3, "formGroup", "ngSubmit", 4, "ngIf"], ["role", "status"], ["role", "alert", 1, "text-danger"], [1, "loader-overlay"], [1, "loader"], [1, "mb-3"], ["for", "email", 1, "form-label"], ["type", "email", "id", "email", "formControlName", "email", "required", "", 1, "form-control"], ["type", "submit", 1, "btn", "btn-primary", "w-100", 3, "disabled"], ["type", "email", "id", "email", "formControlName", "email", "readonly", "", 1, "form-control"], ["for", "otp", 1, "form-label"], ["type", "number", "id", "otp", "formControlName", "otp", "required", "", 1, "form-control"], ["for", "newPassword", 1, "form-label"], ["type", "password", "id", "newPassword", "formControlName", "newPassword", "required", "", 1, "form-control"], ["type", "submit", 1, "btn", "btn-success", "w-100", 3, "disabled"]],
      template: function LoginComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "div", 0)(1, "div", 1)(2, "div", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](3, "img", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "div", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](5, "img", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "div", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Team login");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](8, LoginComponent_p_8_Template, 2, 0, "p", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "form", 8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngSubmit", function LoginComponent_Template_form_ngSubmit_9_listener() {
            return ctx.onSubmit();
          });
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](10, "label", 9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](11, "Email or mobile number");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](12, "div", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](13, "i", 11)(14, "input", 12);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](15, LoginComponent_small_15_Template, 2, 0, "small", 13);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "label", 14);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17, "Password");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](18, "div", 10);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](19, "i", 15)(20, "input", 16);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](21, "div", 17);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](22, "Forgot your password?");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](23, "button", 18);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](24, "LOGIN");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](25, "nav", 19)(26, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](27, "New to our platform? ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](28, "a", 20);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](29, "Register your company");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](30, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](31, "Company Admin \u00B7 Branch Admin \u00B7 Staff");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](32, "a", 21);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](33, "Company login \u2014 setup & subscription");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()()();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](34, LoginComponent_div_34_Template, 2, 0, "div", 22);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](35, "div", 23)(36, "div", 24)(37, "div", 25)(38, "div", 26)(39, "h5", 27);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](40, "Forgot Password");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](41, "button", 28);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](42, "div", 29);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](43, LoginComponent_form_43_Template, 7, 2, "form", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](44, LoginComponent_form_44_Template, 15, 2, "form", 30);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.registered);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx.form);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.form.controls["identifier"].touched && ctx.form.controls["identifier"].hasError("pattern"));
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx.form.invalid || ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](11);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.isLoading);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](9);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.otpFormVisible);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.otpFormVisible);
        }
      },
      dependencies: [_angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NumberValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.RequiredValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_5__.RouterLink],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: #f4f7fb;\n  color: #172c49;\n  font-family: Arial, sans-serif;\n}\n\n[_nghost-%COMP%]    > .auth-page[_ngcontent-%COMP%] {\n  min-height: 100dvh;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  padding: 32px 24px;\n}\n\n.login-container[_ngcontent-%COMP%] {\n  display: grid;\n  grid-template-columns: 1fr 1fr;\n  width: 100%;\n  max-width: 1040px;\n  min-height: 620px;\n  background: #fff;\n  border: 1px solid #e5ebf3;\n  border-radius: 24px;\n  overflow: hidden;\n  box-shadow: 0 16px 48px rgba(21, 49, 86, 0.0705882353);\n}\n\n.left-side[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  background: #08b8e6;\n}\n\n.left-side[_ngcontent-%COMP%]   img[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  height: 100%;\n  object-fit: cover;\n  object-position: center;\n}\n\n.right-side[_ngcontent-%COMP%] {\n  min-width: 0;\n  padding: 48px 44px;\n  display: flex;\n  flex-direction: column;\n  justify-content: center;\n  align-items: center;\n  text-align: center;\n}\n\n.logo[_ngcontent-%COMP%] {\n  width: 224px;\n  height: 56px;\n  object-fit: contain;\n  margin-bottom: 16px;\n}\n\n.company-name[_ngcontent-%COMP%] {\n  font-family: inherit;\n  font-size: 12px;\n  font-weight: 700;\n  letter-spacing: 1px;\n  line-height: 1.6;\n  color: #64748b;\n  margin: 0 0 12px;\n}\n\n.welcome-text[_ngcontent-%COMP%] {\n  font-size: 30px;\n  font-weight: 700;\n  letter-spacing: -0.7px;\n  color: #153b70;\n  margin-bottom: 28px;\n}\n\n.right-side[_ngcontent-%COMP%]   form[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 360px;\n}\n\n.form-label[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 8px;\n  font-size: 13px;\n  font-weight: 600;\n  color: #334155;\n  text-align: left;\n}\n\n.input-group[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  height: 50px;\n  background: #fff;\n  border: 1px solid #cbd5e1;\n  border-radius: 10px;\n  overflow: hidden;\n  transition: border-color 0.15s, box-shadow 0.15s;\n}\n\n.input-group[_ngcontent-%COMP%]:focus-within {\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.0941176471);\n}\n\n.input-group[_ngcontent-%COMP%]   i[_ngcontent-%COMP%] {\n  position: absolute;\n  left: 16px;\n  color: #64748b;\n  font-size: 16px;\n  pointer-events: none;\n}\n\n.input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%] {\n  min-width: 0;\n  width: 100%;\n  height: 100%;\n  padding: 0 14px 0 44px;\n  border: 0;\n  outline: 0;\n  background: transparent;\n  font-size: 14px;\n  color: #172c49;\n}\n\n.input-group[_ngcontent-%COMP%]   input[_ngcontent-%COMP%]::placeholder {\n  color: #94a3b8;\n}\n\n.forgot-password[_ngcontent-%COMP%] {\n  text-align: right;\n  margin-top: 12px;\n  color: #527197;\n  font-size: 12px;\n  cursor: pointer;\n}\n\n.forgot-password[_ngcontent-%COMP%]:hover {\n  color: #153b70;\n}\n\n.btn-login[_ngcontent-%COMP%] {\n  display: block;\n  width: 100%;\n  min-height: 48px;\n  margin-top: 24px;\n  border: 0;\n  border-radius: 10px;\n  background: #17477e;\n  color: #fff;\n  font-size: 14px;\n  font-weight: 700;\n  letter-spacing: 0.3px;\n}\n\n.btn-login[_ngcontent-%COMP%]:hover {\n  background: #103763;\n  color: #fff;\n}\n\n.btn-login[_ngcontent-%COMP%]:disabled {\n  background: #8097b3;\n  color: #fff;\n  opacity: 1;\n  cursor: not-allowed;\n}\n\n.auth-links[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 360px;\n  margin-top: 28px;\n  padding-top: 22px;\n  border-top: 1px solid #e8edf4;\n  display: flex;\n  flex-direction: column;\n  gap: 12px;\n}\n\n.auth-links[_ngcontent-%COMP%]   p[_ngcontent-%COMP%] {\n  margin: 0;\n  color: #64748b;\n  font-size: 12px;\n}\n\n.auth-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%] {\n  color: #17477e;\n  font-size: 13px;\n  font-weight: 600;\n  text-decoration: none;\n}\n\n.auth-links[_ngcontent-%COMP%]   a[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n\n.company-entry[_ngcontent-%COMP%] {\n  display: block;\n  padding: 11px 16px;\n  border: 1px solid #d8e2ee;\n  border-radius: 9px;\n}\n\na[_ngcontent-%COMP%]:focus-visible, button[_ngcontent-%COMP%]:focus-visible {\n  outline: 3px solid #93c5fd;\n  outline-offset: 3px;\n}\n\n.loader-overlay[_ngcontent-%COMP%] {\n  position: fixed;\n  inset: 0;\n  display: flex;\n  justify-content: center;\n  align-items: center;\n  background: rgba(255, 255, 255, 0.8);\n  z-index: 9999;\n}\n\n.loader[_ngcontent-%COMP%] {\n  width: 48px;\n  height: 48px;\n  border: 5px solid #e2e8f0;\n  border-top-color: #17477e;\n  border-radius: 50%;\n  animation: _ngcontent-%COMP%_spin 1s linear infinite;\n}\n\n@keyframes _ngcontent-%COMP%_spin {\n  to {\n    transform: rotate(360deg);\n  }\n}\n@media (max-width: 767px) {\n  [_nghost-%COMP%]    > .auth-page[_ngcontent-%COMP%] {\n    padding: 20px 16px;\n  }\n  .login-container[_ngcontent-%COMP%] {\n    grid-template-columns: 1fr;\n    min-height: 0;\n    max-width: 460px;\n    border-radius: 18px;\n  }\n  .left-side[_ngcontent-%COMP%] {\n    display: none;\n  }\n  .right-side[_ngcontent-%COMP%] {\n    padding: 36px 26px;\n  }\n  .welcome-text[_ngcontent-%COMP%] {\n    font-size: 27px;\n    margin-bottom: 24px;\n  }\n}\n@media (max-width: 360px) {\n  .right-side[_ngcontent-%COMP%] {\n    padding: 28px 18px;\n  }\n}\n.tenant-logo[_ngcontent-%COMP%] {\n  display: block;\n  width: 224px;\n  max-width: 100%;\n  height: 68px;\n  object-fit: contain;\n  margin: 0 auto 16px;\n}\n\n.tenant-initials[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  width: 64px;\n  height: 64px;\n  background: #153b70;\n  color: #fff;\n  border-radius: 18px;\n  font-size: 26px;\n  font-weight: 700;\n  margin: 0 auto 16px;\n}\n\n.tenant-powered[_ngcontent-%COMP%] {\n  display: block;\n  color: #64748b;\n  font-size: 11px;\n  margin: 0 0 18px;\n}\n\n.company-name[_ngcontent-%COMP%] {\n  font-size: 15px;\n  font-weight: 700;\n  color: #334155;\n  margin-bottom: 10px;\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvVVNFUi9sb2dpbi9sb2dpbi5jb21wb25lbnQuc2NzcyJdLCJuYW1lcyI6W10sIm1hcHBpbmdzIjoiQUFDQTtFQUFRLGNBQUE7RUFBZSxrQkFBQTtFQUFtQixtQkFBQTtFQUFvQixjQUFBO0VBQWUsOEJBQUE7QUFLN0U7O0FBSkE7RUFBcUIsa0JBQUE7RUFBbUIsYUFBQTtFQUFjLG1CQUFBO0VBQW9CLHVCQUFBO0VBQXdCLGtCQUFBO0FBWWxHOztBQVhBO0VBQW1CLGFBQUE7RUFBYyw4QkFBQTtFQUErQixXQUFBO0VBQVksaUJBQUE7RUFBa0IsaUJBQUE7RUFBa0IsZ0JBQUE7RUFBaUIseUJBQUE7RUFBMEIsbUJBQUE7RUFBb0IsZ0JBQUE7RUFBaUIsc0RBQUE7QUF3QmhNOztBQXZCQTtFQUFhLFlBQUE7RUFBYSxhQUFBO0VBQWMsbUJBQUE7QUE2QnhDOztBQTVCQTtFQUFpQixjQUFBO0VBQWUsV0FBQTtFQUFZLFlBQUE7RUFBYSxpQkFBQTtFQUFrQix1QkFBQTtBQW9DM0U7O0FBbkNBO0VBQWMsWUFBQTtFQUFhLGtCQUFBO0VBQW1CLGFBQUE7RUFBYyxzQkFBQTtFQUF1Qix1QkFBQTtFQUF3QixtQkFBQTtFQUFvQixrQkFBQTtBQTZDL0g7O0FBNUNBO0VBQVEsWUFBQTtFQUFhLFlBQUE7RUFBYSxtQkFBQTtFQUFvQixtQkFBQTtBQW1EdEQ7O0FBbERBO0VBQWdCLG9CQUFBO0VBQXFCLGVBQUE7RUFBZ0IsZ0JBQUE7RUFBaUIsbUJBQUE7RUFBb0IsZ0JBQUE7RUFBaUIsY0FBQTtFQUFlLGdCQUFBO0FBNEQxSDs7QUEzREE7RUFBZ0IsZUFBQTtFQUFnQixnQkFBQTtFQUFpQixzQkFBQTtFQUFzQixjQUFBO0VBQWUsbUJBQUE7QUFtRXRGOztBQWxFQTtFQUFtQixXQUFBO0VBQVksZ0JBQUE7QUF1RS9COztBQXRFQTtFQUFjLGNBQUE7RUFBZSxrQkFBQTtFQUFtQixlQUFBO0VBQWdCLGdCQUFBO0VBQWlCLGNBQUE7RUFBZSxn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OlsiXG46aG9zdCB7IGRpc3BsYXk6YmxvY2s7IG1pbi1oZWlnaHQ6MTAwZHZoOyBiYWNrZ3JvdW5kOiNmNGY3ZmI7IGNvbG9yOiMxNzJjNDk7IGZvbnQtZmFtaWx5OkFyaWFsLHNhbnMtc2VyaWY7IH1cbjpob3N0ID4gLmF1dGgtcGFnZSB7IG1pbi1oZWlnaHQ6MTAwZHZoOyBkaXNwbGF5OmZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsganVzdGlmeS1jb250ZW50OmNlbnRlcjsgcGFkZGluZzozMnB4IDI0cHg7IH1cbi5sb2dpbi1jb250YWluZXIgeyBkaXNwbGF5OmdyaWQ7IGdyaWQtdGVtcGxhdGUtY29sdW1uczoxZnIgMWZyOyB3aWR0aDoxMDAlOyBtYXgtd2lkdGg6MTA0MHB4OyBtaW4taGVpZ2h0OjYyMHB4OyBiYWNrZ3JvdW5kOiNmZmY7IGJvcmRlcjoxcHggc29saWQgI2U1ZWJmMzsgYm9yZGVyLXJhZGl1czoyNHB4OyBvdmVyZmxvdzpoaWRkZW47IGJveC1zaGFkb3c6MCAxNnB4IDQ4cHggIzE1MzE1NjEyOyB9XG4ubGVmdC1zaWRlIHsgbWluLXdpZHRoOjA7IGRpc3BsYXk6ZmxleDsgYmFja2dyb3VuZDojMDhiOGU2OyB9XG4ubGVmdC1zaWRlIGltZyB7IGRpc3BsYXk6YmxvY2s7IHdpZHRoOjEwMCU7IGhlaWdodDoxMDAlOyBvYmplY3QtZml0OmNvdmVyOyBvYmplY3QtcG9zaXRpb246Y2VudGVyOyB9XG4ucmlnaHQtc2lkZSB7IG1pbi13aWR0aDowOyBwYWRkaW5nOjQ4cHggNDRweDsgZGlzcGxheTpmbGV4OyBmbGV4LWRpcmVjdGlvbjpjb2x1bW47IGp1c3RpZnktY29udGVudDpjZW50ZXI7IGFsaWduLWl0ZW1zOmNlbnRlcjsgdGV4dC1hbGlnbjpjZW50ZXI7IH1cbi5sb2dvIHsgd2lkdGg6MjI0cHg7IGhlaWdodDo1NnB4OyBvYmplY3QtZml0OmNvbnRhaW47IG1hcmdpbi1ib3R0b206MTZweDsgfVxuLmNvbXBhbnktbmFtZSB7IGZvbnQtZmFtaWx5OmluaGVyaXQ7IGZvbnQtc2l6ZToxMnB4OyBmb250LXdlaWdodDo3MDA7IGxldHRlci1zcGFjaW5nOjFweDsgbGluZS1oZWlnaHQ6MS42OyBjb2xvcjojNjQ3NDhiOyBtYXJnaW46MCAwIDEycHg7IH1cbi53ZWxjb21lLXRleHQgeyBmb250LXNpemU6MzBweDsgZm9udC13ZWlnaHQ6NzAwOyBsZXR0ZXItc3BhY2luZzotLjdweDsgY29sb3I6IzE1M2I3MDsgbWFyZ2luLWJvdHRvbToyOHB4OyB9XG4ucmlnaHQtc2lkZSBmb3JtIHsgd2lkdGg6MTAwJTsgbWF4LXdpZHRoOjM2MHB4OyB9XG4uZm9ybS1sYWJlbCB7IGRpc3BsYXk6YmxvY2s7IG1hcmdpbi1ib3R0b206OHB4OyBmb250LXNpemU6MTNweDsgZm9udC13ZWlnaHQ6NjAwOyBjb2xvcjojMzM0MTU1OyB0ZXh0LWFsaWduOmxlZnQ7IH1cbi5pbnB1dC1ncm91cCB7IHBvc2l0aW9uOnJlbGF0aXZlOyBkaXNwbGF5OmZsZXg7IGFsaWduLWl0ZW1zOmNlbnRlcjsgaGVpZ2h0OjUwcHg7IGJhY2tncm91bmQ6I2ZmZjsgYm9yZGVyOjFweCBzb2xpZCAjY2JkNWUxOyBib3JkZXItcmFkaXVzOjEwcHg7IG92ZXJmbG93OmhpZGRlbjsgdHJhbnNpdGlvbjpib3JkZXItY29sb3IgLjE1cyxib3gtc2hhZG93IC4xNXM7IH1cbi5pbnB1dC1ncm91cDpmb2N1cy13aXRoaW4geyBib3JkZXItY29sb3I6IzI1NjNlYjsgYm94LXNoYWRvdzowIDAgMCAzcHggIzI1NjNlYjE4OyB9XG4uaW5wdXQtZ3JvdXAgaSB7IHBvc2l0aW9uOmFic29sdXRlOyBsZWZ0OjE2cHg7IGNvbG9yOiM2NDc0OGI7IGZvbnQtc2l6ZToxNnB4OyBwb2ludGVyLWV2ZW50czpub25lOyB9XG4uaW5wdXQtZ3JvdXAgaW5wdXQgeyBtaW4td2lkdGg6MDsgd2lkdGg6MTAwJTsgaGVpZ2h0OjEwMCU7IHBhZGRpbmc6MCAxNHB4IDAgNDRweDsgYm9yZGVyOjA7IG91dGxpbmU6MDsgYmFja2dyb3VuZDp0cmFuc3BhcmVudDsgZm9udC1zaXplOjE0cHg7IGNvbG9yOiMxNzJjNDk7IH1cbi5pbnB1dC1ncm91cCBpbnB1dDo6cGxhY2Vob2xkZXIgeyBjb2xvcjojOTRhM2I4OyB9XG4uZm9yZ290LXBhc3N3b3JkIHsgdGV4dC1hbGlnbjpyaWdodDsgbWFyZ2luLXRvcDoxMnB4OyBjb2xvcjojNTI3MTk3OyBmb250LXNpemU6MTJweDsgY3Vyc29yOnBvaW50ZXI7IH1cbi5mb3Jnb3QtcGFzc3dvcmQ6aG92ZXIgeyBjb2xvcjojMTUzYjcwOyB9XG4uYnRuLWxvZ2luIHsgZGlzcGxheTpibG9jazsgd2lkdGg6MTAwJTsgbWluLWhlaWdodDo0OHB4OyBtYXJnaW4tdG9wOjI0cHg7IGJvcmRlcjowOyBib3JkZXItcmFkaXVzOjEwcHg7IGJhY2tncm91bmQ6IzE3NDc3ZTsgY29sb3I6I2ZmZjsgZm9udC1zaXplOjE0cHg7IGZvbnQtd2VpZ2h0OjcwMDsgbGV0dGVyLXNwYWNpbmc6LjNweDsgfVxuLmJ0bi1sb2dpbjpob3ZlciB7IGJhY2tncm91bmQ6IzEwMzc2MzsgY29sb3I6I2ZmZjsgfVxuLmJ0bi1sb2dpbjpkaXNhYmxlZCB7IGJhY2tncm91bmQ6IzgwOTdiMzsgY29sb3I6I2ZmZjsgb3BhY2l0eToxOyBjdXJzb3I6bm90LWFsbG93ZWQ7IH1cbi5hdXRoLWxpbmtzIHsgd2lkdGg6MTAwJTsgbWF4LXdpZHRoOjM2MHB4OyBtYXJnaW4tdG9wOjI4cHg7IHBhZGRpbmctdG9wOjIycHg7IGJvcmRlci10b3A6MXB4IHNvbGlkICNlOGVkZjQ7IGRpc3BsYXk6ZmxleDsgZmxleC1kaXJlY3Rpb246Y29sdW1uOyBnYXA6MTJweDsgfVxuLmF1dGgtbGlua3MgcCB7IG1hcmdpbjowOyBjb2xvcjojNjQ3NDhiOyBmb250LXNpemU6MTJweDsgfVxuLmF1dGgtbGlua3MgYSB7IGNvbG9yOiMxNzQ3N2U7IGZvbnQtc2l6ZToxM3B4OyBmb250LXdlaWdodDo2MDA7IHRleHQtZGVjb3JhdGlvbjpub25lOyB9XG4uYXV0aC1saW5rcyBhOmhvdmVyIHsgdGV4dC1kZWNvcmF0aW9uOnVuZGVybGluZTsgfVxuLmNvbXBhbnktZW50cnkgeyBkaXNwbGF5OmJsb2NrOyBwYWRkaW5nOjExcHggMTZweDsgYm9yZGVyOjFweCBzb2xpZCAjZDhlMmVlOyBib3JkZXItcmFkaXVzOjlweDsgfVxuYTpmb2N1cy12aXNpYmxlLGJ1dHRvbjpmb2N1cy12aXNpYmxlIHsgb3V0bGluZTozcHggc29saWQgIzkzYzVmZDsgb3V0bGluZS1vZmZzZXQ6M3B4OyB9XG4ubG9hZGVyLW92ZXJsYXkgeyBwb3NpdGlvbjpmaXhlZDsgaW5zZXQ6MDsgZGlzcGxheTpmbGV4OyBqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyOyBhbGlnbi1pdGVtczpjZW50ZXI7IGJhY2tncm91bmQ6I2ZmZmZmZmNjOyB6LWluZGV4Ojk5OTk7IH1cbi5sb2FkZXIgeyB3aWR0aDo0OHB4OyBoZWlnaHQ6NDhweDsgYm9yZGVyOjVweCBzb2xpZCAjZTJlOGYwOyBib3JkZXItdG9wLWNvbG9yOiMxNzQ3N2U7IGJvcmRlci1yYWRpdXM6NTAlOyBhbmltYXRpb246c3BpbiAxcyBsaW5lYXIgaW5maW5pdGU7IH1cbkBrZXlmcmFtZXMgc3BpbiB7IHRvIHt0cmFuc2Zvcm06cm90YXRlKDM2MGRlZyl9IH1cbkBtZWRpYShtYXgtd2lkdGg6NzY3cHgpIHsgOmhvc3QgPiAuYXV0aC1wYWdlIHsgcGFkZGluZzoyMHB4IDE2cHg7IH0gLmxvZ2luLWNvbnRhaW5lciB7IGdyaWQtdGVtcGxhdGUtY29sdW1uczoxZnI7IG1pbi1oZWlnaHQ6MDsgbWF4LXdpZHRoOjQ2MHB4OyBib3JkZXItcmFkaXVzOjE4cHg7IH0gLmxlZnQtc2lkZSB7IGRpc3BsYXk6bm9uZTsgfSAucmlnaHQtc2lkZSB7IHBhZGRpbmc6MzZweCAyNnB4OyB9IC53ZWxjb21lLXRleHQgeyBmb250LXNpemU6MjdweDsgbWFyZ2luLWJvdHRvbToyNHB4OyB9IH1cbkBtZWRpYShtYXgtd2lkdGg6MzYwcHgpIHsgLnJpZ2h0LXNpZGUge3BhZGRpbmc6MjhweCAxOHB4O30gfVxuXG4udGVuYW50LWxvZ297ZGlzcGxheTpibG9jazt3aWR0aDoyMjRweDttYXgtd2lkdGg6MTAwJTtoZWlnaHQ6NjhweDtvYmplY3QtZml0OmNvbnRhaW47bWFyZ2luOjAgYXV0byAxNnB4fS50ZW5hbnQtaW5pdGlhbHN7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtqdXN0aWZ5LWNvbnRlbnQ6Y2VudGVyO3dpZHRoOjY0cHg7aGVpZ2h0OjY0cHg7YmFja2dyb3VuZDojMTUzYjcwO2NvbG9yOiNmZmY7Ym9yZGVyLXJhZGl1czoxOHB4O2ZvbnQtc2l6ZToyNnB4O2ZvbnQtd2VpZ2h0OjcwMDttYXJnaW46MCBhdXRvIDE2cHh9LnRlbmFudC1wb3dlcmVke2Rpc3BsYXk6YmxvY2s7Y29sb3I6IzY0NzQ4Yjtmb250LXNpemU6MTFweDttYXJnaW46MCAwIDE4cHh9LmNvbXBhbnktbmFtZXtmb250LXNpemU6MTVweDtmb250LXdlaWdodDo3MDA7Y29sb3I6IzMzNDE1NTttYXJnaW4tYm90dG9tOjEwcHh9XG4iXSwic291cmNlUm9vdCI6IiJ9 */"]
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
//# sourceMappingURL=src_app_USER_login_login_component_ts-src_app_service_http-options_ts.js.map