"use client";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Field, FieldError, FieldGroup } from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { authClient } from "@/lib/authClient";
import { signUpSchema } from "@/schemas/auth.schema";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Controller, useForm } from "react-hook-form";
import z from "zod";

function SignInPage() {
  const { control, handleSubmit } = useForm<z.infer<typeof signUpSchema>>({
    resolver: zodResolver(signUpSchema),
    defaultValues: {
      email: "",
      password: "",
      username:""
    },
  });
  const handleSubmitFunc = async (formData: z.infer<typeof signUpSchema>) => {
    const {email, password, username} = formData
    if(!email || !password||!username){
      throw new Error("All Fields are required")
    }
    const {data, error} = await authClient.signUp.email({ email, password, name: username, callbackURL:"/dashboard"})
    if(error){
      console.log(error);
    }
        console.log(data);
  };
  return (
    <div className="max-w-3xl w-full h-screen flex justify-center items-center mx-auto">
      <Card className="w-full border-4 max-w-sm  h-min">
        <CardHeader>
          <CardTitle>Login to your account</CardTitle>
          <CardDescription>
           Enter your details below to create your account
          </CardDescription>
          <CardAction>
            <Button variant="link">
              <Link href="/sign-in">Sign In</Link>
            </Button>
          </CardAction>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleSubmit(handleSubmitFunc)}>
            <FieldGroup className="flex flex-col gap-6">
              <Controller
                name="email"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="email">{field.name}</Label>
                    <Input
                      {...field}
                      id="email"
                      placeholder="Email..."
                      autoComplete="off"
                      className="border-2 border-gray-500 rounded-md"
                      type="email"
                      value={field.value}
                    ></Input>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              ></Controller>
              <Controller
                name="username"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="username">{field.name}</Label>
                    <Input
                      {...field}
                      id="username"
                      placeholder="Username..."
                      autoComplete="off"
                      className="border-2 border-gray-500 rounded-md"
                      type="text"
                      value={field.value}
                    ></Input>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              ></Controller>
              <Controller
                name="password"
                control={control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <Label htmlFor="password">{field.name}</Label>
                    <Input
                      {...field}
                      id="password"
                      type="password"
                      className="border-2 border-gray-500 rounded-md"
                      placeholder="Password..."
                      autoComplete="off"
                      value={field.value}
                    ></Input>
                    {fieldState.error && (
                      <FieldError>{fieldState.error.message}</FieldError>
                    )}
                  </Field>
                )}
              ></Controller>
            </FieldGroup>
            <Button type="submit" className="w-full my-4">
              Sign Up
            </Button>
          </form>
        </CardContent>
        <CardFooter className="flex-col gap-2">
          <Button variant="outline" className="w-full">
            Continue with Google
          </Button>
        </CardFooter>
      </Card>
    </div>
  );
}

export default SignInPage;
