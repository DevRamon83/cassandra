import { useContext, useState, type SubmitEvent } from "react";
import { authSchema, z, type AuthInterface } from "../../../shared";
import authHandler from "../api/handlers/authHandler";
import { useNavigate } from "react-router-dom";
import { useAuthErrors } from "../hooks/useAuthErrors";
import type { AuthError } from "../typings/interfaces";
import { errorCodes } from "../constants/errorCodes";
import AuthEndpoint from "../ui/AuthEndpoint";
import { AuthContext } from "../context";
import { classes } from "../constants/classes";
import { usePing } from "../hooks/UsePing";
import RenderFallback from "../ui/RenderFallback";

export default function Auth() {
  const [type, setType] = useState("login");
  const [isLocked, setIsLocked] = useState(false);
  const { errorHandler, errors, errorRes, setErrorRes, setErrors } =
    useAuthErrors();
  const { setAuth } = useContext(AuthContext);
  const navigate = useNavigate();
  const isServerAwake = usePing();

  const fetch = async (data: AuthInterface) => {
    const res = await authHandler(data);

    if (res.error) {
      setIsLocked(false);
      setErrorRes(res.errorMessage);
      return;
    }

    setIsLocked(false);
    setAuth(res.data);
    navigate("/dashboard");
  };

  const standardAuth = async (e: SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (isLocked) return;
    setIsLocked(true);
    const rawData = Object.fromEntries(new FormData(e.currentTarget));
    const result = authSchema.safeParse(rawData);

    if (!result.success) {
      setIsLocked(false);
      const fieldErrors = z.flattenError(result.error).fieldErrors as AuthError;
      errorHandler(fieldErrors);
      return;
    }

    fetch(result.data);
  };

  const guestAuth = () => {
    if (isLocked) return;
    const data = { endpoint: "login", username: "guest", psw: "Guest123!" };
    fetch(data);
  };

  const { auth } = classes;

  const inputClass = (value: keyof AuthError) => {
    if (!errors || !errors[value]) return auth.input;
    if (errors[value].length > 0) return auth.error;
  };

  const errorsReset = () => {
    setErrors(null);
    setErrorRes(null);
  };

  return (
    <>
      <AuthEndpoint type={type} setType={setType} />

      {!isServerAwake ? (
        <RenderFallback fallbackClass={auth.pseudoAuth} />
      ) : (
        <form
          onClick={errorsReset}
          className={auth.form}
          onSubmit={standardAuth}
        >
          <input name="endpoint" value={type} type="hidden" />

          <div className={inputClass("username")}>
            <input name="username" type="text" placeholder="username" />
          </div>
          <p>{errors?.username && errorCodes[errors.username[0]]}</p>

          <div className={inputClass("username")}>
            <input name="psw" type="password" placeholder="password" />
          </div>
          <p>{errors?.psw && errorCodes[errors.psw[0]]}</p>
          <p>{errorRes}</p>

          <button className={auth.sendBtn} type="submit">
            {type}
          </button>
          {type === "login" && (
            <button className={auth.guest} onClick={guestAuth} type="button">
              Enter as a guest
            </button>
          )}
        </form>
      )}
    </>
  );
}
