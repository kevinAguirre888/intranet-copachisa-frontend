import type { SyntheticEvent } from "react";
import { Button, FieldError, Form, InputGroup, Label, TextField } from "@heroui/react";
import { useState } from "react";
import { MdOutlinePersonOutline, MdOutlineCleaningServices, MdLockOutline, MdLogin, MdVisibility, MdVisibilityOff } from "react-icons/md";
import logoCopachisaCompleto from "@/assets/images/logo-copachisa-completo.png";

const LoginForm = () => {
  const [isPasswordVisible, setIsPasswordVisible] = useState(false);

  const handleSubmit = (event: SyntheticEvent<HTMLFormElement>) => {
    event.preventDefault();
  };

  return (
    <div className="grid w-full grid-cols-1 overflow-hidden rounded-2xl bg-white shadow-2xl md:grid-cols-[2.2fr_2.8fr]">
      <div className="flex items-center justify-center border-b border-slate-200 bg-slate-50 p-8 md:border-b-0 md:border-r md:p-10">
        <img
          src={logoCopachisaCompleto}
          alt="Copachisa - Calidad que construye prestigio; Experiencia que da resultados."
          className="h-auto w-full max-w-[260px] object-contain"
        />
      </div>

      <Form
        className="flex w-full flex-col gap-4 bg-white p-8 md:p-10"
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
            Usuario
          </Label>
          <InputGroup className="h-12 w-full rounded-xl bg-slate-50 transition-colors hover:bg-slate-100 focus-within:border-copachisa focus-within:ring-2 focus-within:ring-copachisa has-[[aria-invalid=true]]:border-danger has-[[aria-invalid=true]]:focus-within:ring-2 has-[[aria-invalid=true]]:focus-within:ring-danger">
            <InputGroup.Prefix>
              <MdOutlinePersonOutline className="size-4 text-zinc-500" aria-hidden="true" />
            </InputGroup.Prefix>
            <InputGroup.Input
              type="email"
              className="w-full"
              placeholder="Ingresa tu usuario de LINK"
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
          <InputGroup className="h-12 w-full rounded-xl bg-slate-50 transition-colors hover:bg-slate-100 focus-within:border-copachisa focus-within:ring-2 focus-within:ring-copachisa has-[[aria-invalid=true]]:border-danger has-[[aria-invalid=true]]:focus-within:ring-2 has-[[aria-invalid=true]]:focus-within:ring-danger">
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
            className="h-12 flex-1 rounded-xl bg-[#25282A] px-4 text-slate-50 transition hover:bg-[#25282A] hover:text-slate-50/75"
          >
            <MdOutlineCleaningServices size={22} />
            Limpiar
          </Button>
        </div>
      </Form>
    </div>
  );
};

export default LoginForm;