import React from "react";
import {
  Mail,
  Lock,
  User,
  Eye,
  Sparkles,
  ArrowRight,
  WandSparkles,
} from "lucide-react";
import useAuth from "../hooks/useAuth";

const Register = () => {
  const { navigate, register, handleSubmit, errors, registerFormSubmit } =
    useAuth();

  return (
    <div className="flex min-h-screen items-center justify-center bg-[#f7f2f1] px-4 py-2">
      <div className="grid w-full max-w-4xl overflow-hidden rounded-2xl bg-[#fffdfb] shadow-xl md:grid-cols-2">
        <div className="relative hidden flex-col justify-between overflow-hidden bg-[#704653] p-7 text-[#fff7f3] md:flex">
          <div className="absolute -right-24 -top-24 h-80 w-80 rounded-full border border-[#c4aa70]/20" />
          <div className="absolute -right-12 -top-12 h-56 w-56 rounded-full border border-[#c4aa70]/20" />
          <div className="absolute -bottom-32 -left-24 h-80 w-80 rounded-full border border-[#c4aa70]/20" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-2xl font-semibold tracking-tight">
              <WandSparkles size={23} className="text-[#d6bd83]" />
              lumos<span className="text-[#d6bd83]">.</span>
            </div>
          </div>

          <div className="relative z-10 space-y-4">
            <Sparkles className="text-[#d6bd83]" size={30} />

            <h1 className="font-serif text-4xl leading-tight">
              Your story
              <br />
              starts here.
            </h1>

            <p className="max-w-xs text-sm leading-7 text-[#f0dfe2]/75">
              Create your own space, discover your house and bring a little more
              magic into your everyday routine.
            </p>

            <div className="h-px w-16 bg-[#c4aa70]" />

            <p className="font-serif text-sm italic text-[#d6bd83]">
              Every great journey begins with a single step.
            </p>
          </div>

          <p className="relative z-10 text-xs tracking-widest text-[#f0dfe2]/50">
            YOUR OWN LITTLE CORNER OF MAGIC
          </p>
        </div>

        <div className="flex items-center justify-center px-7 py-5 sm:px-9">
          <div className="w-full max-w-xs space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-semibold tracking-[0.25em] text-[#a47b87]">
                BEGIN YOUR JOURNEY
              </p>

              <h2 className="font-serif text-3xl text-[#393038]">
                Create account.
              </h2>

              <p className="text-sm text-[#8b7f84]">
                A new space, just for you.
              </p>
            </div>

            <form
              onSubmit={handleSubmit(registerFormSubmit)}
              className="space-y-2.5"
            >
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-sm font-medium text-[#55464c]">
                    First name
                  </label>

                  <div className="flex items-center gap-2 rounded-xl border border-[#eee5e5] bg-[#faf7f6] px-3 transition focus-within:border-[#b77c8e]">
                    <User size={16} className="shrink-0 text-[#a88b94]" />

                    <input
                      {...register("firstName", {
                        required: "first name is required",
                        minLength: {
                          value: 2,
                          message: "at least 2 characters required",
                        },
                      })}
                      type="text"
                      placeholder="First name"
                      className="w-full min-w-0 bg-transparent py-2.5 text-sm text-[#393038] outline-none placeholder:text-[#b5a9ad]"
                    />
                  </div>

                  {errors.firstName && (
                    <p className="text-xs text-red-500">
                      {errors.firstName.message}
                    </p>
                  )}
                </div>

                <div className="space-y-1">
                  <label className="text-sm font-medium text-[#55464c]">
                    Last name
                  </label>

                  <div className="flex items-center gap-2 rounded-xl border border-[#eee5e5] bg-[#faf7f6] px-3 transition focus-within:border-[#b77c8e]">
                    <User size={16} className="shrink-0 text-[#a88b94]" />

                    <input
                      {...register("lastName", {
                        required: "last name is required",
                        minLength: {
                          value: 2,
                          message: "at least 2 characters required",
                        },
                      })}
                      type="text"
                      placeholder="Last name"
                      className="w-full min-w-0 bg-transparent py-2.5 text-sm text-[#393038] outline-none placeholder:text-[#b5a9ad]"
                    />
                  </div>

                  {errors.lastName && (
                    <p className="text-xs text-red-500">
                      {errors.lastName.message}
                    </p>
                  )}
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-[#55464c]">
                  Username
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#eee5e5] bg-[#faf7f6] px-4 transition focus-within:border-[#b77c8e]">
                  <span className="text-sm text-[#a88b94]">@</span>

                  <input
                    {...register("username", {
                      required: "username is required",
                      minLength: {
                        value: 3,
                        message: "username must contain at least 3 characters",
                      },
                    })}
                    type="text"
                    placeholder="Choose a username"
                    className="w-full bg-transparent py-2 text-sm text-[#393038] outline-none placeholder:text-[#b5a9ad]"
                  />
                </div>

                {errors.username && (
                  <p className="text-xs text-red-500">
                    {errors.username.message}
                  </p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-[#55464c]">
                  Email address
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#eee5e5] bg-[#faf7f6] px-4 transition focus-within:border-[#b77c8e]">
                  <Mail size={18} className="text-[#a88b94]" />

                  <input
                    {...register("email", {
                      required: "email address is required",
                      pattern: {
                        value: /^\S+@\S+\.\S+$/,
                        message: "please enter a valid email address",
                      },
                    })}
                    type="email"
                    placeholder="you@example.com"
                    className="w-full bg-transparent py-2 text-sm text-[#393038] outline-none placeholder:text-[#b5a9ad]"
                  />
                </div>

                {errors.email && (
                  <p className="text-xs text-red-500">{errors.email.message}</p>
                )}
              </div>

              <div className="space-y-1">
                <label className="text-sm font-medium text-[#55464c]">
                  Password
                </label>

                <div className="flex items-center gap-3 rounded-xl border border-[#eee5e5] bg-[#faf7f6] px-4 transition focus-within:border-[#b77c8e]">
                  <Lock size={18} className="text-[#a88b94]" />

                  <input
                    {...register("password", {
                      required: "password is required",
                      minLength: {
                        value: 6,
                        message: "password must contain at least 6 characters",
                      },
                    })}
                    type="password"
                    placeholder="Create a password"
                    className="w-full bg-transparent py-2 text-sm text-[#393038] outline-none placeholder:text-[#b5a9ad]"
                  />

                  <Eye size={18} className="cursor-pointer text-[#a88b94]" />
                </div>

                {errors.password && (
                  <p className="text-xs text-red-500">
                    {errors.password.message}
                  </p>
                )}
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#82485a] py-2.5 text-sm font-medium text-white transition hover:bg-[#704653]"
              >
                Create account <ArrowRight size={17} />
              </button>
            </form>

            <p className="text-center text-sm text-[#858087]">
              Already have an account?{" "}
              <button
                type="button"
                onClick={() => navigate("/")}
                className="font-semibold text-[#82485a] hover:text-[#704653]"
              >
                Sign in
              </button>
            </p>

            <div className="flex items-center justify-center gap-2 text-xs text-[#aaa0a4]">
              <Sparkles size={12} />
              <span>Your next chapter awaits</span>
              <Sparkles size={12} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Register;
