"use strict";
(self["webpackChunkCRM16"] = self["webpackChunkCRM16"] || []).push([["src_app_USER_signup_signup_component_ts"],{

/***/ 92196:
/*!*************************************************!*\
  !*** ./src/app/USER/signup/signup.component.ts ***!
  \*************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   SignupComponent: () => (/* binding */ SignupComponent)
/* harmony export */ });
/* harmony import */ var _angular_common__WEBPACK_IMPORTED_MODULE_7__ = __webpack_require__(/*! @angular/common */ 60316);
/* harmony import */ var _angular_forms__WEBPACK_IMPORTED_MODULE_4__ = __webpack_require__(/*! @angular/forms */ 34456);
/* harmony import */ var _angular_router__WEBPACK_IMPORTED_MODULE_6__ = __webpack_require__(/*! @angular/router */ 95072);
/* harmony import */ var src_environments_environment__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! src/environments/environment */ 45312);
/* harmony import */ var _shared_company_logo_company_logo_component__WEBPACK_IMPORTED_MODULE_1__ = __webpack_require__(/*! ../../shared/company-logo/company-logo.component */ 14812);
/* harmony import */ var _shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_2__ = __webpack_require__(/*! ../../shared/domestic-phone.directive */ 29622);
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_3__ = __webpack_require__(/*! @angular/core */ 37580);
/* harmony import */ var _angular_common_http__WEBPACK_IMPORTED_MODULE_5__ = __webpack_require__(/*! @angular/common/http */ 46443);











function SignupComponent_p_8_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 8);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r0 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r0.errorMessage);
  }
}
function SignupComponent_p_9_Template(rf, ctx) {
  if (rf & 1) {
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "p", 9);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](1, " Your company is ready. ");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "a", 10);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Sign in to your company workspace");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](4, ".\n");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
  }
  if (rf & 2) {
    const ctx_r1 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](2);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("href", ctx_r1.workspaceLoginUrl, _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵsanitizeUrl"]);
  }
}
function SignupComponent_form_10_Template(rf, ctx) {
  if (rf & 1) {
    const _r4 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵgetCurrentView"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "form", 11);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵlistener"]("ngSubmit", function SignupComponent_form_10_Template_form_ngSubmit_0_listener() {
      _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵrestoreView"](_r4);
      const ctx_r3 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
      return _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵresetView"](ctx_r3.register());
    });
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](1, "div", 12)(2, "label", 13);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Company name *");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](4, "input", 14);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](5, "div", 12)(6, "label", 15);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Logo letters (optional)");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](8, "input", 16);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](9, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](10, "Enter two letters, or leave blank to use initials from your company name.");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "div", 17);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](12, "app-company-logo", 18);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "div", 12)(14, "label", 19);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, "Company email *");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](16, "input", 20);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](17, "div", 21)(18, "label", 22);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](19, "Password *");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](20, "input", 23);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](21, "small");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](22, "At least 8 characters");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](23, "div", 21)(24, "label", 24);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](25, "Confirm password *");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](26, "input", 25);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](27, "div", 21)(28, "label", 26);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](29, "Phone");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](30, "input", 27);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](31, "div", 21)(32, "label", 28);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](33, "Contact name");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](34, "input", 29);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](35, "div", 12)(36, "label", 30);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](37, "Address");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](38, "input", 31);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](39, "div", 12)(40, "label", 32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](41, "State");
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](42, "input", 33);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](43, "div", 12)(44, "button", 34);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](45);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
  }
  if (rf & 2) {
    const ctx_r2 = _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵnextContext"]();
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("formGroup", ctx_r2.form);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](12);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("text", ctx_r2.form.controls.name.value)("letters", ctx_r2.form.controls.logoText.value);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](32);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("disabled", ctx_r2.submitting);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
    _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtextInterpolate"](ctx_r2.submitting ? "Registering\u2026" : "Register company");
  }
}
class SignupComponent {
  constructor(fb, http, router) {
    this.fb = fb;
    this.http = http;
    this.router = router;
    this.submitting = false;
    this.errorMessage = '';
    this.workspaceLoginUrl = '';
    this.form = this.fb.group({
      logoText: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.pattern(/^[a-zA-Z]{2}$/)],
      name: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      email: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.email]],
      password: ['', [_angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.minLength(8)]],
      confirmPassword: ['', _angular_forms__WEBPACK_IMPORTED_MODULE_4__.Validators.required],
      phone: [''],
      address: [''],
      state: [''],
      customerName: ['']
    });
  }
  register() {
    if (this.submitting) return;
    this.form.markAllAsTouched();
    if (this.form.invalid) {
      this.errorMessage = 'Enter company name, valid email and a password of at least 8 characters.';
      return;
    }
    const {
      confirmPassword,
      ...payload
    } = this.form.getRawValue();
    if (payload.password !== confirmPassword) {
      this.errorMessage = 'Passwords must match.';
      return;
    }
    if (!payload.name?.trim()) {
      this.errorMessage = 'Enter company name.';
      return;
    }
    this.submitting = true;
    this.errorMessage = '';
    this.http.post(src_environments_environment__WEBPACK_IMPORTED_MODULE_0__.environment.baseUrl.replace(/\/+$/, '') + '/company/register', payload).subscribe({
      next: result => {
        this.submitting = false;
        if (result.workspaceUrl) {
          this.workspaceLoginUrl = new URL('/clogin?registered=1', result.workspaceUrl).href;
          return;
        }
        this.router.navigate(['/clogin'], {
          queryParams: {
            registered: 1
          }
        });
      },
      error: err => {
        this.submitting = false;
        this.errorMessage = err.error?.message || err.error?.msg || 'Registration failed. Please try again.';
      }
    });
  }
  static {
    this.ɵfac = function SignupComponent_Factory(t) {
      return new (t || SignupComponent)(_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormBuilder), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_common_http__WEBPACK_IMPORTED_MODULE_5__.HttpClient), _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdirectiveInject"](_angular_router__WEBPACK_IMPORTED_MODULE_6__.Router));
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵdefineComponent"]({
      type: SignupComponent,
      selectors: [["app-signup"]],
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵStandaloneFeature"]],
      decls: 18,
      vars: 3,
      consts: [[1, "register-card"], ["src", "assets/tittlelogo.svg", "alt", "CargoNest", 1, "auth-logo"], ["class", "alert alert-danger", "role", "alert", 4, "ngIf"], ["class", "alert alert-success", "role", "status", 4, "ngIf"], ["class", "row g-3", 3, "formGroup", "ngSubmit", 4, "ngIf"], [1, "mt-4"], ["routerLink", "/clogin"], ["routerLink", "/login"], ["role", "alert", 1, "alert", "alert-danger"], ["role", "status", 1, "alert", "alert-success"], [3, "href"], [1, "row", "g-3", 3, "formGroup", "ngSubmit"], [1, "col-12"], ["for", "name"], ["id", "name", "formControlName", "name", "autocomplete", "organization", 1, "form-control"], ["for", "logo-text"], ["id", "logo-text", "formControlName", "logoText", "maxlength", "2", "minlength", "2", "pattern", "[A-Za-z]{2}", "placeholder", "Example: AL", 1, "form-control", 2, "text-transform", "uppercase"], [1, "p-3", "mt-3", "border", "rounded", "bg-white"], [3, "text", "letters"], ["for", "email"], ["id", "email", "type", "email", "formControlName", "email", "autocomplete", "email", 1, "form-control"], [1, "col-sm-6"], ["for", "password"], ["id", "password", "type", "password", "formControlName", "password", "autocomplete", "new-password", 1, "form-control"], ["for", "confirm"], ["id", "confirm", "type", "password", "formControlName", "confirmPassword", "autocomplete", "new-password", 1, "form-control"], ["for", "phone"], ["id", "phone", "formControlName", "phone", "type", "tel", "domesticPhone", "", 1, "form-control"], ["for", "contact"], ["id", "contact", "formControlName", "customerName", 1, "form-control"], ["for", "address"], ["id", "address", "formControlName", "address", 1, "form-control"], ["for", "state"], ["id", "state", "formControlName", "state", 1, "form-control"], [1, "btn", "btn-primary", 3, "disabled"]],
      template: function SignupComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](0, "main", 0);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelement"](1, "img", 1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](2, "h1");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](3, "Register your company");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](4, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](5, "100 free bookings per company. Then INR 1,000/month for unlimited bookings.");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](6, "p");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](7, "Create a company account, then sign in to set up admins and subadmins.");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](8, SignupComponent_p_8_Template, 2, 1, "p", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](9, SignupComponent_p_9_Template, 5, 1, "p", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtemplate"](10, SignupComponent_form_10_Template, 46, 5, "form", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](11, "p", 5);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](12, "Already registered? ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](13, "a", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](14, "Company login");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](15, " \u00B7 ");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementStart"](16, "a", 7);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵtext"](17, "Staff login");
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.errorMessage);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", ctx.workspaceLoginUrl);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵadvance"](1);
          _angular_core__WEBPACK_IMPORTED_MODULE_3__["ɵɵproperty"]("ngIf", !ctx.workspaceLoginUrl);
        }
      },
      dependencies: [_shared_domestic_phone_directive__WEBPACK_IMPORTED_MODULE_2__.DomesticPhoneDirective, _shared_company_logo_company_logo_component__WEBPACK_IMPORTED_MODULE_1__.CompanyLogoComponent, _angular_common__WEBPACK_IMPORTED_MODULE_7__.CommonModule, _angular_common__WEBPACK_IMPORTED_MODULE_7__.NgIf, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.ReactiveFormsModule, _angular_forms__WEBPACK_IMPORTED_MODULE_4__["ɵNgNoValidate"], _angular_forms__WEBPACK_IMPORTED_MODULE_4__.DefaultValueAccessor, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatus, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.NgControlStatusGroup, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.MinLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.MaxLengthValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.PatternValidator, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormGroupDirective, _angular_forms__WEBPACK_IMPORTED_MODULE_4__.FormControlName, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterModule, _angular_router__WEBPACK_IMPORTED_MODULE_6__.RouterLink],
      styles: ["[_nghost-%COMP%] {\n  display: block;\n  min-height: 100dvh;\n  background: #f4f7fb;\n  padding: 36px 20px;\n  color: #172c49;\n  font-family: Arial, sans-serif;\n}\n\n.register-card[_ngcontent-%COMP%] {\n  width: 100%;\n  max-width: 680px;\n  margin: auto;\n  padding: 36px 40px;\n  border: 1px solid #e5ebf3;\n  border-radius: 20px;\n  background: #fff;\n  box-shadow: 0 16px 48px rgba(21, 49, 86, 0.0705882353);\n  box-sizing: border-box;\n}\n\n.auth-logo[_ngcontent-%COMP%] {\n  display: block;\n  width: 224px;\n  height: 56px;\n  object-fit: contain;\n  margin-bottom: 24px;\n}\n\nh1[_ngcontent-%COMP%] {\n  font-size: 28px;\n  font-weight: 700;\n  letter-spacing: -0.6px;\n  color: #153b70;\n  margin: 0 0 10px;\n}\n\np[_ngcontent-%COMP%] {\n  font-size: 14px;\n  line-height: 1.6;\n  color: #64748b;\n}\n\nform[_ngcontent-%COMP%] {\n  margin-top: 8px;\n}\n\nlabel[_ngcontent-%COMP%] {\n  display: block;\n  margin-bottom: 7px;\n  color: #334155;\n  font-size: 13px;\n  font-weight: 600;\n}\n\n.form-control[_ngcontent-%COMP%] {\n  height: 46px;\n  border: 1px solid #cbd5e1;\n  border-radius: 9px;\n  font-size: 14px;\n  color: #172c49;\n}\n\n.form-control[_ngcontent-%COMP%]:focus {\n  border-color: #2563eb;\n  box-shadow: 0 0 0 3px rgba(37, 99, 235, 0.0941176471);\n}\n\nsmall[_ngcontent-%COMP%] {\n  display: block;\n  color: #64748b;\n  font-size: 12px;\n  margin-top: 6px;\n}\n\n.btn-primary[_ngcontent-%COMP%] {\n  min-height: 48px;\n  width: 100%;\n  margin-top: 10px;\n  border: 0;\n  border-radius: 9px;\n  background: #17477e;\n  font-size: 14px;\n  font-weight: 700;\n}\n\n.btn-primary[_ngcontent-%COMP%]:hover {\n  background: #103763;\n}\n\n.btn-primary[_ngcontent-%COMP%]:disabled {\n  background: #8097b3;\n}\n\na[_ngcontent-%COMP%] {\n  color: #17477e;\n  font-weight: 600;\n  text-decoration: none;\n}\n\na[_ngcontent-%COMP%]:hover {\n  text-decoration: underline;\n}\n\n.register-card[_ngcontent-%COMP%]    > p[_ngcontent-%COMP%]:last-child {\n  padding-top: 20px;\n  border-top: 1px solid #e8edf4;\n  margin-bottom: 0;\n  font-size: 13px;\n}\n\n@media (max-width: 575px) {\n  [_nghost-%COMP%] {\n    padding: 20px 14px;\n  }\n  .register-card[_ngcontent-%COMP%] {\n    padding: 28px 22px;\n  }\n  h1[_ngcontent-%COMP%] {\n    font-size: 25px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvVVNFUi9zaWdudXAvc2lnbnVwLmNvbXBvbmVudC5zY3NzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUNBO0VBQVEsY0FBQTtFQUFlLGtCQUFBO0VBQW1CLG1CQUFBO0VBQW9CLGtCQUFBO0VBQW1CLGNBQUE7RUFBZSw4QkFBQTtBQU1oRzs7QUFMQTtFQUFpQixXQUFBO0VBQVksZ0JBQUE7RUFBaUIsWUFBQTtFQUFhLGtCQUFBO0VBQW1CLHlCQUFBO0VBQTBCLG1CQUFBO0VBQW9CLGdCQUFBO0VBQWlCLHNEQUFBO0VBQWtDLHNCQUFBO0FBaUIvSzs7QUFoQkE7RUFBYSxjQUFBO0VBQWUsWUFBQTtFQUFhLFlBQUE7RUFBYSxtQkFBQTtFQUFvQixtQkFBQTtBQXdCMUU7O0FBdkJBO0VBQUksZUFBQTtFQUFnQixnQkFBQTtFQUFpQixzQkFBQTtFQUFzQixjQUFBO0VBQWUsZ0JBQUE7QUErQjFFOztBQTlCQTtFQUFHLGVBQUE7RUFBZ0IsZ0JBQUE7RUFBaUIsY0FBQTtBQW9DcEM7O0FBbkNBO0VBQU0sZUFBQTtBQXVDTjs7QUF0Q0E7RUFBTyxjQUFBO0VBQWUsa0JBQUE7RUFBbUIsY0FBQTtFQUFlLGVBQUE7RUFBZ0IsZ0JBQUE7QUE4Q3hFOztBQTdDQTtFQUFnQixZQUFBO0VBQWEseUJBQUE7RUFBMEIsa0JBQUE7RUFBbUIsZUFBQTtFQUFnQixjQUFBO0FBcUQxRjs7QUFwREE7RUFBc0IscUJBQUE7RUFBc0IscURBQUE7QUF5RDVDOztBQXhEQTtFQUFPLGNBQUE7RUFBZSxjQUFBO0VBQWUsZUFBQTtFQUFnQixlQUFBO0FBK0RyRDs7QUE5REE7RUFBYyxnQkFBQTtFQUFpQixXQUFBO0VBQVksZ0JBQUE7RUFBaUIsU0FBQTtFQUFVLGtCQUFBO0VBQW1CLG1CQUFBO0VBQW9CLGVBQUE7RUFBZ0IsZ0JBQUE7QUF5RTdIOztBQXhFQTtFQUFvQixtQkFBQTtBQTRFcEI7O0FBNUV5QztFQUF1QixtQkFBQTtBQWdGaEU7O0FBL0VBO0VBQUcsY0FBQTtFQUFlLGdCQUFBO0VBQWlCLHFCQUFBO0FBcUZuQzs7QUFyRjBEO0VBQVMsMEJBQUE7QUF5Rm5FOztBQXhGQTtFQUErQixpQkFBQTtFQUFrQiw2QkFBQTtFQUE4QixnQkFBQTtFQUFpQixlQUFBO0FBK0ZoRzs7QUE5RkE7RUFBeUI7SUFBTyxrQkFBQTtFQW1HOUI7RUFuR2tEO0lBQWdCLGtCQUFBO0VBc0dsRTtFQXRHc0Y7SUFBSSxlQUFBO0VBeUcxRjtBQUNGIiwic291cmNlc0NvbnRlbnQiOlsiXG46aG9zdCB7IGRpc3BsYXk6YmxvY2s7IG1pbi1oZWlnaHQ6MTAwZHZoOyBiYWNrZ3JvdW5kOiNmNGY3ZmI7IHBhZGRpbmc6MzZweCAyMHB4OyBjb2xvcjojMTcyYzQ5OyBmb250LWZhbWlseTpBcmlhbCxzYW5zLXNlcmlmOyB9XG4ucmVnaXN0ZXItY2FyZCB7IHdpZHRoOjEwMCU7IG1heC13aWR0aDo2ODBweDsgbWFyZ2luOmF1dG87IHBhZGRpbmc6MzZweCA0MHB4OyBib3JkZXI6MXB4IHNvbGlkICNlNWViZjM7IGJvcmRlci1yYWRpdXM6MjBweDsgYmFja2dyb3VuZDojZmZmOyBib3gtc2hhZG93OjAgMTZweCA0OHB4ICMxNTMxNTYxMjsgYm94LXNpemluZzpib3JkZXItYm94OyB9XG4uYXV0aC1sb2dvIHsgZGlzcGxheTpibG9jazsgd2lkdGg6MjI0cHg7IGhlaWdodDo1NnB4OyBvYmplY3QtZml0OmNvbnRhaW47IG1hcmdpbi1ib3R0b206MjRweDsgfVxuaDEge2ZvbnQtc2l6ZToyOHB4OyBmb250LXdlaWdodDo3MDA7IGxldHRlci1zcGFjaW5nOi0uNnB4OyBjb2xvcjojMTUzYjcwOyBtYXJnaW46MCAwIDEwcHg7fVxucCB7Zm9udC1zaXplOjE0cHg7IGxpbmUtaGVpZ2h0OjEuNjsgY29sb3I6IzY0NzQ4Yjt9XG5mb3JtIHttYXJnaW4tdG9wOjhweDt9XG5sYWJlbCB7ZGlzcGxheTpibG9jazsgbWFyZ2luLWJvdHRvbTo3cHg7IGNvbG9yOiMzMzQxNTU7IGZvbnQtc2l6ZToxM3B4OyBmb250LXdlaWdodDo2MDA7fVxuLmZvcm0tY29udHJvbCB7IGhlaWdodDo0NnB4OyBib3JkZXI6MXB4IHNvbGlkICNjYmQ1ZTE7IGJvcmRlci1yYWRpdXM6OXB4OyBmb250LXNpemU6MTRweDsgY29sb3I6IzE3MmM0OTsgfVxuLmZvcm0tY29udHJvbDpmb2N1cyB7IGJvcmRlci1jb2xvcjojMjU2M2ViOyBib3gtc2hhZG93OjAgMCAwIDNweCAjMjU2M2ViMTg7IH1cbnNtYWxsIHtkaXNwbGF5OmJsb2NrOyBjb2xvcjojNjQ3NDhiOyBmb250LXNpemU6MTJweDsgbWFyZ2luLXRvcDo2cHg7fVxuLmJ0bi1wcmltYXJ5IHttaW4taGVpZ2h0OjQ4cHg7IHdpZHRoOjEwMCU7IG1hcmdpbi10b3A6MTBweDsgYm9yZGVyOjA7IGJvcmRlci1yYWRpdXM6OXB4OyBiYWNrZ3JvdW5kOiMxNzQ3N2U7IGZvbnQtc2l6ZToxNHB4OyBmb250LXdlaWdodDo3MDA7fVxuLmJ0bi1wcmltYXJ5OmhvdmVyIHtiYWNrZ3JvdW5kOiMxMDM3NjM7fSAuYnRuLXByaW1hcnk6ZGlzYWJsZWQge2JhY2tncm91bmQ6IzgwOTdiMzt9XG5hIHtjb2xvcjojMTc0NzdlOyBmb250LXdlaWdodDo2MDA7IHRleHQtZGVjb3JhdGlvbjpub25lO30gYTpob3ZlciB7dGV4dC1kZWNvcmF0aW9uOnVuZGVybGluZTt9XG4ucmVnaXN0ZXItY2FyZCA+IHA6bGFzdC1jaGlsZCB7cGFkZGluZy10b3A6MjBweDsgYm9yZGVyLXRvcDoxcHggc29saWQgI2U4ZWRmNDsgbWFyZ2luLWJvdHRvbTowOyBmb250LXNpemU6MTNweDt9XG5AbWVkaWEobWF4LXdpZHRoOjU3NXB4KSB7Omhvc3Qge3BhZGRpbmc6MjBweCAxNHB4O30gLnJlZ2lzdGVyLWNhcmQge3BhZGRpbmc6MjhweCAyMnB4O30gaDEge2ZvbnQtc2l6ZToyNXB4O30gfVxuIl0sInNvdXJjZVJvb3QiOiIifQ== */"]
    });
  }
}

/***/ }),

/***/ 14812:
/*!***************************************************************!*\
  !*** ./src/app/shared/company-logo/company-logo.component.ts ***!
  \***************************************************************/
/***/ ((__unused_webpack_module, __webpack_exports__, __webpack_require__) => {

__webpack_require__.r(__webpack_exports__);
/* harmony export */ __webpack_require__.d(__webpack_exports__, {
/* harmony export */   CompanyLogoComponent: () => (/* binding */ CompanyLogoComponent)
/* harmony export */ });
/* harmony import */ var _angular_core__WEBPACK_IMPORTED_MODULE_0__ = __webpack_require__(/*! @angular/core */ 37580);

class CompanyLogoComponent {
  constructor() {
    this.text = '';
    this.letters = '';
    this.compact = false;
  }
  get label() {
    return this.text?.trim() || 'Your Company';
  }
  get initials() {
    if (/^[a-z]{2}$/i.test(this.letters?.trim() || '')) return this.letters.trim().toUpperCase();
    const words = this.label.match(/\p{L}+/gu) || ['CN'];
    const initials = words.length > 1 ? Array.from(words[0])[0] + Array.from(words[1])[0] : Array.from(words[0]).slice(0, 2).join('');
    return (initials.length === 1 ? initials + initials : initials).toUpperCase();
  }
  get palette() {
    return ['#153b70', '#35ccb1'];
  }
  static {
    this.ɵfac = function CompanyLogoComponent_Factory(t) {
      return new (t || CompanyLogoComponent)();
    };
  }
  static {
    this.ɵcmp = /*@__PURE__*/_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵdefineComponent"]({
      type: CompanyLogoComponent,
      selectors: [["app-company-logo"]],
      inputs: {
        text: "text",
        letters: "letters",
        compact: "compact"
      },
      standalone: true,
      features: [_angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵStandaloneFeature"]],
      decls: 12,
      vars: 9,
      consts: [["role", "img", 1, "wordmark"], ["aria-hidden", "true", 1, "monogram"], [1, "letters"], ["viewBox", "0 0 24 24", "fill", "none", 1, "arrow"], ["d", "M4 12h15m-6-6 6 6-6 6", "stroke", "currentColor", "stroke-width", "2.5", "stroke-linecap", "round", "stroke-linejoin", "round"], [1, "type"], [1, "rule"]],
      template: function CompanyLogoComponent_Template(rf, ctx) {
        if (rf & 1) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](0, "div", 0)(1, "span", 1)(2, "span", 2);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceSVG"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](4, "svg", 3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](5, "path", 4);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵnamespaceHTML"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](6, "span", 5)(7, "strong");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](8);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]();
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelement"](9, "span", 6);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementStart"](10, "small");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtext"](11, "MOVE FORWARD. TOGETHER.");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵelementEnd"]()()();
        }
        if (rf & 2) {
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵstyleProp"]("--brand", ctx.palette[0])("--accent", ctx.palette[1]);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵclassProp"]("compact", ctx.compact);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵattribute"]("aria-label", ctx.label + " logo");
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](3);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.initials);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵadvance"](5);
          _angular_core__WEBPACK_IMPORTED_MODULE_0__["ɵɵtextInterpolate"](ctx.label);
        }
      },
      styles: [".wordmark.compact[_ngcontent-%COMP%] {\n  padding: 0;\n  gap: 10px;\n  max-width: 230px;\n}\n\n.compact[_ngcontent-%COMP%]   .monogram[_ngcontent-%COMP%] {\n  width: 38px;\n  height: 38px;\n  border-radius: 11px 11px 11px 3px;\n  box-shadow: none;\n}\n\n.compact[_ngcontent-%COMP%]   .letters[_ngcontent-%COMP%] {\n  font-size: 16px;\n}\n\n.compact[_ngcontent-%COMP%]   .arrow[_ngcontent-%COMP%] {\n  width: 14px;\n  height: 14px;\n  top: 1px;\n  right: 3px;\n}\n\n.compact[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-size: 15px;\n  letter-spacing: 0;\n  color: inherit;\n}\n\n.compact[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%] {\n  color: inherit;\n}\n\n.compact[_ngcontent-%COMP%]   .rule[_ngcontent-%COMP%], .compact[_ngcontent-%COMP%]   .type[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  display: none;\n}\n\n[_nghost-%COMP%] {\n  display: block;\n  max-width: 100%;\n}\n\n.wordmark[_ngcontent-%COMP%] {\n  display: flex;\n  align-items: center;\n  gap: 16px;\n  max-width: 390px;\n  margin: 0 auto;\n  text-align: left;\n  padding: 14px 0;\n}\n\n.monogram[_ngcontent-%COMP%] {\n  position: relative;\n  display: flex;\n  align-items: center;\n  justify-content: center;\n  flex-shrink: 0;\n  width: 70px;\n  height: 70px;\n  border-radius: 20px 20px 20px 5px;\n  background: var(--brand);\n  color: white;\n  box-shadow: 5px 5px 0 color-mix(in srgb, var(--accent) 25%, transparent);\n}\n\n.letters[_ngcontent-%COMP%] {\n  font-family: Arial, sans-serif;\n  font-size: 27px;\n  font-weight: 800;\n  letter-spacing: -1px;\n  transform: translateY(3px);\n}\n\n.arrow[_ngcontent-%COMP%] {\n  position: absolute;\n  right: 8px;\n  top: 4px;\n  width: 23px;\n  height: 23px;\n  color: var(--accent);\n}\n\n.type[_ngcontent-%COMP%] {\n  min-width: 0;\n  display: flex;\n  flex-direction: column;\n  gap: 8px;\n}\n\n.type[_ngcontent-%COMP%]   strong[_ngcontent-%COMP%] {\n  font-family: Arial, sans-serif;\n  font-size: clamp(22px, 3vw, 31px);\n  font-weight: 800;\n  letter-spacing: -1px;\n  line-height: 1.12;\n  color: var(--brand);\n  overflow-wrap: anywhere;\n}\n\n.rule[_ngcontent-%COMP%] {\n  height: 3px;\n  width: 38px;\n  background: var(--accent);\n  border-radius: 3px;\n}\n\n.type[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n  font-family: Arial, sans-serif;\n  font-size: 8px;\n  letter-spacing: 1.5px;\n  line-height: 1.5;\n  font-weight: 700;\n  color: #64748b;\n}\n\n@media (max-width: 420px) {\n  .wordmark[_ngcontent-%COMP%] {\n    gap: 12px;\n  }\n  .monogram[_ngcontent-%COMP%] {\n    width: 58px;\n    height: 58px;\n    border-radius: 16px 16px 16px 4px;\n  }\n  .letters[_ngcontent-%COMP%] {\n    font-size: 23px;\n  }\n  .type[_ngcontent-%COMP%]   small[_ngcontent-%COMP%] {\n    font-size: 7px;\n    letter-spacing: 1px;\n  }\n}\n/*# sourceMappingURL=data:application/json;charset=utf-8;base64,eyJ2ZXJzaW9uIjozLCJzb3VyY2VzIjpbIndlYnBhY2s6Ly8uL3NyYy9hcHAvc2hhcmVkL2NvbXBhbnktbG9nby9jb21wYW55LWxvZ28uY29tcG9uZW50LnRzIl0sIm5hbWVzIjpbXSwibWFwcGluZ3MiOiJBQUFBO0VBQWtCLFVBQUE7RUFBVSxTQUFBO0VBQVMsZ0JBQUE7QUFJckM7O0FBSnFEO0VBQW1CLFdBQUE7RUFBVyxZQUFBO0VBQVksaUNBQUE7RUFBaUMsZ0JBQUE7QUFXaEk7O0FBWGdKO0VBQWtCLGVBQUE7QUFlbEs7O0FBZmlMO0VBQWdCLFdBQUE7RUFBVyxZQUFBO0VBQVksUUFBQTtFQUFRLFVBQUE7QUFzQmhPOztBQXRCME87RUFBc0IsZUFBQTtFQUFlLGlCQUFBO0VBQWlCLGNBQUE7QUE0QmhTOztBQTVCOFM7RUFBZSxjQUFBO0FBZ0M3VDs7QUFoQzJVO0VBQW9DLGFBQUE7QUFvQy9XOztBQXBDNFg7RUFBTSxjQUFBO0VBQWMsZUFBQTtBQXlDaFo7O0FBekMrWjtFQUFVLGFBQUE7RUFBYSxtQkFBQTtFQUFtQixTQUFBO0VBQVMsZ0JBQUE7RUFBZ0IsY0FBQTtFQUFjLGdCQUFBO0VBQWdCLGVBQUE7QUFtRGhnQjs7QUFuRCtnQjtFQUFVLGtCQUFBO0VBQWtCLGFBQUE7RUFBYSxtQkFBQTtFQUFtQix1QkFBQTtFQUF1QixjQUFBO0VBQWMsV0FBQTtFQUFXLFlBQUE7RUFBWSxpQ0FBQTtFQUFpQyx3QkFBQTtFQUF3QixZQUFBO0VBQVksd0VBQUE7QUFpRTVzQjs7QUFqRWt4QjtFQUFTLDhCQUFBO0VBQTZCLGVBQUE7RUFBZSxnQkFBQTtFQUFnQixvQkFBQTtFQUFvQiwwQkFBQTtBQXlFMzJCOztBQXpFcTRCO0VBQU8sa0JBQUE7RUFBa0IsVUFBQTtFQUFVLFFBQUE7RUFBUSxXQUFBO0VBQVcsWUFBQTtFQUFZLG9CQUFBO0FBa0Z2OEI7O0FBbEYyOUI7RUFBTSxZQUFBO0VBQVksYUFBQTtFQUFhLHNCQUFBO0VBQXNCLFFBQUE7QUF5RmhoQzs7QUF6RndoQztFQUFhLDhCQUFBO0VBQTZCLGlDQUFBO0VBQStCLGdCQUFBO0VBQWdCLG9CQUFBO0VBQW9CLGlCQUFBO0VBQWlCLG1CQUFBO0VBQW1CLHVCQUFBO0FBbUd6cUM7O0FBbkdnc0M7RUFBTSxXQUFBO0VBQVcsV0FBQTtFQUFXLHlCQUFBO0VBQXlCLGtCQUFBO0FBMEdydkM7O0FBMUd1d0M7RUFBWSw4QkFBQTtFQUE2QixjQUFBO0VBQWMscUJBQUE7RUFBcUIsZ0JBQUE7RUFBZ0IsZ0JBQUE7RUFBZ0IsY0FBQTtBQW1IbjNDOztBQW5IaTRDO0VBQXdCO0lBQVUsU0FBQTtFQXdIajZDO0VBeEgwNkM7SUFBVSxXQUFBO0lBQVcsWUFBQTtJQUFZLGlDQUFBO0VBNkgzOEM7RUE3SDQrQztJQUFTLGVBQUE7RUFnSXIvQztFQWhJb2dEO0lBQVksY0FBQTtJQUFjLG1CQUFBO0VBb0k5aEQ7QUFDRiIsInNvdXJjZXNDb250ZW50IjpbIi53b3JkbWFyay5jb21wYWN0e3BhZGRpbmc6MDtnYXA6MTBweDttYXgtd2lkdGg6MjMwcHh9LmNvbXBhY3QgLm1vbm9ncmFte3dpZHRoOjM4cHg7aGVpZ2h0OjM4cHg7Ym9yZGVyLXJhZGl1czoxMXB4IDExcHggMTFweCAzcHg7Ym94LXNoYWRvdzpub25lfS5jb21wYWN0IC5sZXR0ZXJze2ZvbnQtc2l6ZToxNnB4fS5jb21wYWN0IC5hcnJvd3t3aWR0aDoxNHB4O2hlaWdodDoxNHB4O3RvcDoxcHg7cmlnaHQ6M3B4fS5jb21wYWN0IC50eXBlIHN0cm9uZ3tmb250LXNpemU6MTVweDtsZXR0ZXItc3BhY2luZzowO2NvbG9yOmluaGVyaXR9LmNvbXBhY3QgLnR5cGV7Y29sb3I6aW5oZXJpdH0uY29tcGFjdCAucnVsZSwuY29tcGFjdCAudHlwZSBzbWFsbHtkaXNwbGF5Om5vbmV9Omhvc3R7ZGlzcGxheTpibG9jazttYXgtd2lkdGg6MTAwJX0ud29yZG1hcmt7ZGlzcGxheTpmbGV4O2FsaWduLWl0ZW1zOmNlbnRlcjtnYXA6MTZweDttYXgtd2lkdGg6MzkwcHg7bWFyZ2luOjAgYXV0bzt0ZXh0LWFsaWduOmxlZnQ7cGFkZGluZzoxNHB4IDB9Lm1vbm9ncmFte3Bvc2l0aW9uOnJlbGF0aXZlO2Rpc3BsYXk6ZmxleDthbGlnbi1pdGVtczpjZW50ZXI7anVzdGlmeS1jb250ZW50OmNlbnRlcjtmbGV4LXNocmluazowO3dpZHRoOjcwcHg7aGVpZ2h0OjcwcHg7Ym9yZGVyLXJhZGl1czoyMHB4IDIwcHggMjBweCA1cHg7YmFja2dyb3VuZDp2YXIoLS1icmFuZCk7Y29sb3I6d2hpdGU7Ym94LXNoYWRvdzo1cHggNXB4IDAgY29sb3ItbWl4KGluIHNyZ2IsdmFyKC0tYWNjZW50KSAyNSUsdHJhbnNwYXJlbnQpfS5sZXR0ZXJze2ZvbnQtZmFtaWx5OkFyaWFsLHNhbnMtc2VyaWY7Zm9udC1zaXplOjI3cHg7Zm9udC13ZWlnaHQ6ODAwO2xldHRlci1zcGFjaW5nOi0xcHg7dHJhbnNmb3JtOnRyYW5zbGF0ZVkoM3B4KX0uYXJyb3d7cG9zaXRpb246YWJzb2x1dGU7cmlnaHQ6OHB4O3RvcDo0cHg7d2lkdGg6MjNweDtoZWlnaHQ6MjNweDtjb2xvcjp2YXIoLS1hY2NlbnQpfS50eXBle21pbi13aWR0aDowO2Rpc3BsYXk6ZmxleDtmbGV4LWRpcmVjdGlvbjpjb2x1bW47Z2FwOjhweH0udHlwZSBzdHJvbmd7Zm9udC1mYW1pbHk6QXJpYWwsc2Fucy1zZXJpZjtmb250LXNpemU6Y2xhbXAoMjJweCwzdncsMzFweCk7Zm9udC13ZWlnaHQ6ODAwO2xldHRlci1zcGFjaW5nOi0xcHg7bGluZS1oZWlnaHQ6MS4xMjtjb2xvcjp2YXIoLS1icmFuZCk7b3ZlcmZsb3ctd3JhcDphbnl3aGVyZX0ucnVsZXtoZWlnaHQ6M3B4O3dpZHRoOjM4cHg7YmFja2dyb3VuZDp2YXIoLS1hY2NlbnQpO2JvcmRlci1yYWRpdXM6M3B4fS50eXBlIHNtYWxse2ZvbnQtZmFtaWx5OkFyaWFsLHNhbnMtc2VyaWY7Zm9udC1zaXplOjhweDtsZXR0ZXItc3BhY2luZzoxLjVweDtsaW5lLWhlaWdodDoxLjU7Zm9udC13ZWlnaHQ6NzAwO2NvbG9yOiM2NDc0OGJ9QG1lZGlhKG1heC13aWR0aDo0MjBweCl7LndvcmRtYXJre2dhcDoxMnB4fS5tb25vZ3JhbXt3aWR0aDo1OHB4O2hlaWdodDo1OHB4O2JvcmRlci1yYWRpdXM6MTZweCAxNnB4IDE2cHggNHB4fS5sZXR0ZXJze2ZvbnQtc2l6ZToyM3B4fS50eXBlIHNtYWxse2ZvbnQtc2l6ZTo3cHg7bGV0dGVyLXNwYWNpbmc6MXB4fX0iXSwic291cmNlUm9vdCI6IiJ9 */"]
    });
  }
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

/***/ })

}]);
//# sourceMappingURL=src_app_USER_signup_signup_component_ts.js.map