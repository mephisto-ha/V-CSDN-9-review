# make        编译并运行测试
# make clean  清理
CC     ?= cc
# -Wall -Wextra 打开警告；-fsanitize 在运行时抓内存错误和未定义行为，调试阶段一定要开
CFLAGS ?= -std=c11 -Wall -Wextra -g -O1 -fsanitize=address,undefined -Iinclude
SRC    := $(wildcard src/*.c)
OBJ    := $(SRC:src/%.c=build/%.o)
 
test: build/test_all
	./$<
 
build/test_all: tests/test_all.c $(OBJ)
	$(CC) $(CFLAGS) $^ -o $@
 
# 模式规则：每个 .c 单独编译成 .o，改了哪个只重新编译哪个
build/%.o: src/%.c include/%.h | build
	$(CC) $(CFLAGS) -c $< -o $@
 
build:
	mkdir -p $@
 
clean:
	rm -rf build
 
.PHONY: test clean
