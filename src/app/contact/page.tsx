import React from 'react';

export default function ContactPage() {
    return (
        <div className="contact-page" style={{ backgroundColor: '#f5f2ef', backgroundImage: "url('/assets/bg-pattern.svg')", backgroundRepeat: 'repeat', backgroundSize: '120px 120px', minHeight: 'calc(100vh - 76px)' }}>
            <section className="contact-hero-section py-5 bg-primary text-white text-center">
                <div className="container">
                    <h1 className="display-4">Hubungi Kami</h1>
                    <p className="lead">Kami suka mendengar daripada anda</p>
                </div>
            </section>

            <section className="contact-content-section py-5">
                <div className="container">
                    <div className="row justify-content-center">
                        <div className="col-md-8">
                            <div className="card shadow-sm border-0 p-4">
                                <form>
                                    <div className="mb-3">
                                        <label className="form-label">Nama</label>
                                        <input type="text" className="form-control" placeholder="Nama Anda" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Emel</label>
                                        <input type="email" className="form-control" placeholder="Emel Anda" />
                                    </div>
                                    <div className="mb-3">
                                        <label className="form-label">Mesej</label>
                                        <textarea className="form-control" rows={5} placeholder="Mesej Anda"></textarea>
                                    </div>
                                    <button type="submit" className="btn btn-primary w-100">Hantar Mesej</button>
                                </form>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}
