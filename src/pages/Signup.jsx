import React, { useState, useEffect } from "react";
import { Container, Row, Col, Form, FormGroup } from "reactstrap";
import Helmet from "../components/Helmet/Helmet";
import { Link } from "react-router-dom";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
import { setDoc, doc } from "firebase/firestore";

import { auth } from "../firebase.config";
import { storage } from "../firebase.config";
import { db } from "../firebase.config";

import { toast } from "react-toastify";

import "../styles/login.css"
import { useNavigate } from "react-router-dom";

const signupErrors = {
  "auth/email-already-in-use": "Este e-mail já está cadastrado. Use a opção Entrar.",
  "auth/invalid-email": "Digite um e-mail válido.",
  "auth/weak-password": "A senha é muito fraca. Use pelo menos 6 caracteres e siga os requisitos de senha do projeto.",
  "auth/password-does-not-meet-requirements": "A senha não atende aos requisitos de segurança do projeto.",
  "auth/operation-not-allowed": "O cadastro por e-mail e senha não está habilitado no Firebase.",
  "auth/invalid-api-key": "A configuração do Firebase está inválida. Confira a chave do projeto e reinicie o servidor.",
  "auth/app-not-authorized": "Este aplicativo não está autorizado a usar o Firebase. Confira as restrições da chave do projeto.",
  "auth/network-request-failed": "Não foi possível conectar ao Firebase. Confira sua conexão e tente novamente.",
  "auth/too-many-requests": "Muitas tentativas de cadastro. Aguarde antes de tentar novamente.",
  "auth/configuration-not-found": "O Authentication ainda não está configurado neste projeto Firebase.",
};

const Signup = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [file, setFile] = useState(null);
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);

  const navigate = useNavigate()

  const signup = async (e) => {
    e.preventDefault()
    if (password !== confirmPassword) {
      toast.error("As senhas devem ser iguais.")
      return
    }
    if (file && (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size >= 5 * 1024 * 1024)) {
      toast.error("Selecione uma imagem JPEG, PNG ou WebP com menos de 5 MB.")
      return
    }

    setLoading(true)
    let accountCreated = false
    try {
      const { user } = await createUserWithEmailAndPassword(auth, email, password)
      accountCreated = true
      await updateProfile(user, { displayName: username, photoURL: "" })
      await setDoc(doc(db, "users", user.uid), {
        uid: user.uid,
        displayName: username,
        email: user.email,
        photoURL: "",
      })

      let photoSaved = true
      if (file) {
        try {
          const storageRef = ref(storage, `users/${user.uid}/profile/avatar`)
          await uploadBytes(storageRef, file)
          const photoURL = await getDownloadURL(storageRef)
          await updateProfile(user, { photoURL })
          await setDoc(doc(db, "users", user.uid), { photoURL }, { merge: true })
        } catch (error) {
          photoSaved = false
          toast.warn(`Conta e perfil criados. Não foi possível salvar a foto; você pode usar a conta normalmente. (${error.code || "erro-desconhecido"})`, { autoClose: 12000 })
        }
      }

      if (photoSaved) toast.success("Conta criada")
      navigate("/checkout")
    } catch (error) {
      const code = error.code || "erro-desconhecido"
      const message = signupErrors[code] || "Não foi possível criar a conta. Tente novamente."
      toast.error(accountCreated
        ? `A conta foi criada, mas não foi possível salvar o perfil. Você já pode entrar com seu e-mail e senha. (${code})`
        : `${message} (${code})`, { autoClose: 12000 })
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [])

  return (
    <Helmet title="Registro">
      <section>
        <Container>
          <Row>
            {loading ? (<Col lg="12" className="text-center">
              <h5 className="fw-bold">Carregando....</h5>
            </Col>) : (<Col lg="6" className="m-auto text-center">
              <h3 className="fw-bold mb-4">Registre-se</h3>

              <Form className="auth_form" onSubmit={signup}>
                <FormGroup className="form_group">
                  <p className="text-start">Usuário</p>
                  <input type="text" placeholder="Usuário" required
                    value={username} onChange={e => setUsername(e.target.value)} />
                </FormGroup>
                <FormGroup className="form_group">
                  <p className="text-start">Email</p>
                  <input type="email" placeholder="Email" required
                    value={email} onChange={e => setEmail(e.target.value)} />
                </FormGroup>
                <FormGroup className="form_group">
                  <p className="text-start">Senha</p>
                  <input type="password" placeholder="Senha" required minLength={6}
                    value={password} onChange={e => setPassword(e.target.value)} />
                </FormGroup>
                <FormGroup className="form_group">
                  <p className="text-start">Confirme a senha</p>
                  <input type="password" placeholder="Confirme a senha" required minLength={6}
                    value={confirmPassword} onChange={e => setConfirmPassword(e.target.value)} />
                </FormGroup>
                <FormGroup className="form_group">
                  <p className="text-start">Imagem do perfil (opcional)</p>
                  <input type="file" accept="image/jpeg,image/png,image/webp"
                    onChange={e => setFile(e.target.files[0])} />
                </FormGroup>

                <button type="submit" className="buy_btn auth_btn">Criar Conta</button>
                <p>Já tem uma conta? <Link to="/login">Entrar</Link></p>
              </Form>
            </Col>)}
          </Row>
        </Container>
      </section>
    </Helmet>
  )
}

export default Signup
