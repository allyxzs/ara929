# ARA 929 — Central de Inteligência
.PHONY: build test demo catalogo sonda grafico serve assets check clean

build:
	./bin/ara929 --version

test:
	node --test tests/*.test.ts

demo:
	./bin/ara929 demo

catalogo:
	./bin/ara929 catalogo

sonda:
	./bin/ara929 sonda

grafico:
	./bin/ara929 grafico > assets/grafico.svg

serve:
	./bin/ara929 serve

assets:
	python3 tools/make_assets.py

check: test
	./bin/ara929 grafico > /tmp/ara929-grafico-check.svg
	diff assets/grafico.svg /tmp/ara929-grafico-check.svg
	./bin/ara929 demo > /dev/null

clean:
	rm -rf node_modules dist
