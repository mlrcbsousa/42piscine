#include "../driver.h"

#include "ft.h"

void	ft_putchar(char c) { write(1, &c, 1); }
void	ft_swap(int *a, int *b) { int t = *a; *a = *b; *b = t; }
void	ft_putstr(char *str) { write(1, str, strlen(str)); }
int		ft_strlen(char *str) { return ((int)strlen(str)); }
int		ft_strcmp(char *s1, char *s2) { return (strcmp(s1, s2)); }

int	main(void)
{
	int	a = 1, b = 2;

	ft_putchar('x');
	ft_putchar('\n');
	ft_swap(&a, &b);
	ft_putstr("swapped\n");
	printf("a %d, b %d, strlen %d, strcmp %d\n", a, b, ft_strlen("four"), sign(ft_strcmp("a", "b")));
	return (0);
}
