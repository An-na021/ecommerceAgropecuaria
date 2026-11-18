import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container } from "reactstrap";
import { toast } from "react-toastify";
import Helmet from "../components/Helmet/Helmet";
import useAdmin from "../custom-hooks/useAdmin";
import useCatalog from "../custom-hooks/useCatalog";
import { categories, categoryLabel } from "../assets/data/products";
import { saveProduct, removeProduct, importDemoProducts } from "../services/catalog";
import "../styles/admin.css";

const blank = { productName: "", category: "petshop", price: "", imgUrl: "/agro/racao.svg", shortDesc: "", description: "", available: true };
export default function Admin() {
  const access = useAdmin();
  const catalog = useCatalog();
  const [form, setForm] = useState(blank);
  const [editing, setEditing] = useState(null);
  const [busy, setBusy] = useState(false);
  const [search, setSearch] = useState("");
  const [pendingDelete, setPendingDelete] = useState(null);
  const [importing, setImporting] = useState(false);
  const field = event => setForm({ ...form, [event.target.name]: event.target.type === "checkbox" ? event.target.checked : event.target.value });
  const reset = () => { setForm(blank); setEditing(null); };
  const run = async (operation, message, after = () => {}) => {
    setBusy(true);
    try { await operation(); after(); toast.success(message); }
    catch (error) { toast.error(error.code ? `Não foi possível salvar a alteração. Confira sua conexão e permissão de administrador. (${error.code})` : error.message); }
    finally { setBusy(false); }
  };
  let content;
  if (access.loading) content = <p role="status">Verificando acesso…</p>;
  else if (!access.user) content = <div><p>Entre com uma conta de administrador para gerenciar o catálogo.</p><Link className="buy_btn" to="/login?redirect=/admin">Entrar</Link></div>;
  else if (!access.isAdmin) content = <div><h2>Acesso restrito</h2><p>{access.error || "Esta conta ainda não tem permissão para administrar o catálogo."}</p><p>Use uma conta autorizada pela loja.</p><Link className="text-link" to="/products">Voltar ao catálogo</Link></div>;
  else content = <>
    <div className="admin-toolbar"><p>Atualize os produtos da loja. As alterações aparecem no catálogo após salvar.</p><Link to="/products" className="text-link">Ver catálogo</Link></div>
    {catalog.error && <p role="alert" className="admin-notice">{catalog.error}</p>}
    {catalog.isDemo && <div className="admin-notice"><p>O site ainda exibe o catálogo de demonstração. Importe os itens atuais para começar a editá-los ou cadastre seu primeiro produto.</p><button type="button" disabled={busy || catalog.loading} onClick={() => setImporting(true)}>Importar os 8 produtos atuais</button>
      {importing && <div role="alert"><p>Os produtos e preços de demonstração serão publicados no catálogo. Você poderá editá-los em seguida.</p><button type="button" disabled={busy} onClick={() => run(importDemoProducts, "Produtos importados", () => setImporting(false))}>Confirmar importação</button><button type="button" disabled={busy} onClick={() => setImporting(false)}>Cancelar</button></div>}
    </div>}
    <div className="admin-grid"><form className="admin-form" onSubmit={event => { event.preventDefault(); run(() => saveProduct(editing, form), "Produto salvo", reset); }}>
      <h2>{editing ? "Editar produto" : "Novo produto"}</h2>
      <fieldset disabled={busy || catalog.loading}><label>Nome<input name="productName" value={form.productName} onChange={field} required maxLength={160} /></label>
        <label>Categoria<select name="category" value={form.category} onChange={field}>{categories.map(item => <option key={item.id} value={item.id}>{item.label}</option>)}</select></label>
        <label>Preço (R$)<input name="price" type="number" min="0" max="1000000" step="0.01" value={form.price} onChange={field} required /></label>
        <label>Endereço da imagem<input name="imgUrl" value={form.imgUrl} onChange={field} required maxLength={2048} aria-describedby="image-help" /></label><p id="image-help">Use o link HTTPS de uma foto ou um caminho de imagem do site, como /agro/racao.svg.</p>
        <label>Resumo<textarea name="shortDesc" value={form.shortDesc} onChange={field} maxLength={500} rows={2} /></label>
        <label>Descrição<textarea name="description" value={form.description} onChange={field} maxLength={5000} rows={4} /></label>
        <label className="admin-checkbox"><input type="checkbox" name="available" checked={form.available} onChange={field} /> Disponível para compra</label>
        <button className="buy_btn" type="submit">{busy ? "Salvando…" : "Salvar produto"}</button>{editing && <button type="button" onClick={reset}>Cancelar edição</button>}
      </fieldset>
    </form><div className="admin-list"><h2>Produtos cadastrados</h2><label>Buscar produto<input value={search} onChange={event => setSearch(event.target.value)} type="search" /></label>
      {catalog.loading ? <p role="status">Carregando produtos…</p> : catalog.isDemo ? <p>Importe o catálogo atual ou adicione um produto.</p> : <>
        <p role="status">{catalog.products.length} produto(s) cadastrado(s)</p>
        {catalog.products.filter(item => item.productName.toLocaleLowerCase("pt-BR").includes(search.toLocaleLowerCase("pt-BR"))).map(item => <article className="admin-product" key={item.id}>
          <h3>{item.productName}</h3><p>{categoryLabel(item.category)} · {item.price.toLocaleString("pt-BR", { style: "currency", currency: "BRL" })}</p><span className="admin-status">{item.available === false ? "Indisponível" : "Disponível"}</span>
          <div className="admin-row-actions"><button type="button" disabled={busy} onClick={() => { setEditing(item.id); setForm({ ...blank, ...item }); window.scrollTo({ top: 0, behavior: "smooth" }); }}>Editar<span className="visually-hidden"> {item.productName}</span></button>
            <button type="button" disabled={busy} onClick={() => run(() => saveProduct(item.id, { ...item, available: item.available === false }), "Disponibilidade atualizada")}>{item.available === false ? "Disponibilizar" : "Marcar indisponível"}<span className="visually-hidden"> {item.productName}</span></button>
            <button type="button" disabled={busy} onClick={() => setPendingDelete(item.id)}>Excluir<span className="visually-hidden"> {item.productName}</span></button></div>
          {pendingDelete === item.id && <div role="alert"><p>Excluir “{item.productName}”? Esta ação não pode ser desfeita.</p><button type="button" disabled={busy} onClick={() => run(() => removeProduct(item.id), "Produto excluído", () => { setPendingDelete(null); if (editing === item.id) reset(); })}>Confirmar exclusão</button><button type="button" disabled={busy} onClick={() => setPendingDelete(null)}>Cancelar</button></div>}
        </article>)}
      </>}
    </div></div>
  </>;
  return <Helmet title="Administração"><section className="admin-page"><Container><span className="eyebrow">AGROPECUÁRIA CENTENÁRIO</span><h1>Administrar catálogo</h1>{content}</Container></section></Helmet>;
}
