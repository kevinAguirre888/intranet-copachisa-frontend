import type { SyntheticEvent } from "react";
import { Button, FieldError, Form, InputGroup, Label, TextField } from "@heroui/react";
import { useState } from "react";
import { MdMailOutline, MdOutlineCleaningServices, MdLockOutline, MdLogin, MdVisibility, MdVisibilityOff } from "react-icons/md";

const LoginForm = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <Form
      className="flex w-full max-w-md flex-col gap-4 rounded-lg bg-white p-8 shadow-lg"
      validationBehavior="aria"
      onSubmit={handleSubmit}
    >
      <h1 className="mb-6 text-center text-3xl font-bold text-zinc-900">
        Inicio de sesión
      </h1>

      <TextField
        name="email"
        type="email"
        isRequired
        className="w-full"
        validate={(value) => {
          if (value && !/^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i.test(value)) {
            return "Ingresa un correo electrónico válido.";
          }

          return null;
        }}
      >
        <Label className="font-medium text-zinc-700">
          Correo electrónico
        </Label>
        <InputGroup className="h-12 w-full rounded-xl bg-gray-50 transition-colors hover:bg-gray-100 focus-within:border-copachisa focus-within:ring-2 focus-within:ring-copachisa has-[[aria-invalid=true]]:border-danger has-[[aria-invalid=true]]:focus-within:ring-2 has-[[aria-invalid=true]]:focus-within:ring-danger">
          <InputGroup.Prefix>
            <MdMailOutline className="size-4 text-zinc-500" aria-hidden="true" />
          </InputGroup.Prefix>
          <InputGroup.Input
            type="email"
            className="w-full"
            placeholder="correo@copachisa.com"
            autoComplete="email"
          />
        </InputGroup>
        <FieldError />
      </TextField>

      <TextField
        name="password"
        type={isPasswordVisible ? "text" : "password"}
        isRequired
        className="w-full"
      >
        <Label className="font-medium text-zinc-700">
          Contraseña
        </Label>
        <InputGroup className="h-12 w-full rounded-xl bg-gray-50 transition-colors hover:bg-gray-100 focus-within:border-copachisa focus-within:ring-2 focus-within:ring-copachisa has-[[aria-invalid=true]]:border-danger has-[[aria-invalid=true]]:focus-within:ring-2 has-[[aria-invalid=true]]:focus-within:ring-danger">
          <InputGroup.Prefix>
            <MdLockOutline className="size-4 text-zinc-500" aria-hidden="true" />
          </InputGroup.Prefix>
          <InputGroup.Input
            type={isPasswordVisible ? "text" : "password"}
            className="w-full"
            placeholder="Ingresa tu contraseña"
            autoComplete="current-password"
          />
          <InputGroup.Suffix className="pe-0">
            <Button
              type="button"
              isIconOnly
              aria-label={isPasswordVisible ? "Ocultar contraseña" : "Mostrar contraseña"}
              aria-pressed={isPasswordVisible}
              size="sm"
              variant="ghost"
              onPress={() => setIsPasswordVisible((visible) => !visible)}
            >
              {isPasswordVisible
                ? <MdVisibilityOff className="size-4" aria-hidden="true" />
                : <MdVisibility className="size-4" aria-hidden="true" />}
            </Button>
          </InputGroup.Suffix>
        </InputGroup>
        <FieldError />
      </TextField>

      <div className="mt-2 flex w-full gap-2">
        <Button
          type="submit"
          className="h-12 flex-1 rounded-xl bg-copachisa px-4 font-bold text-black transition hover:bg-copachisa/85"
        >
          <MdLogin size={22} />
          Entrar
        </Button>
        <Button
          type="reset"
          variant="secondary"
          className="h-12 flex-1 rounded-xl bg-zinc-950 px-4 text-zinc-300 transition hover:bg-zinc-950 hover:text-zinc-300/75"
        >
          <MdOutlineCleaningServices size={22} />
          Limpiar
        </Button>
      </div>
    </Form>
  );
};

export default LoginForm;