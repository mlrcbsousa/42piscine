#include "../driver.h"

char	*ft_strcpy(char *dest, char *src);

int	main(int argc, char **argv)
{
	INPUTS("hello", "", "with spaces");
	for (int i = 0; i < n_in; i++)
	{
		char	*a = malloc(strlen(in[i]) + 1), *b = malloc(strlen(in[i]) + 1);
		char	*r = ft_strcpy(a, in[i]);

		strcpy(b, in[i]);
		show(a);
		printf(" (returns dest: %s, %s)\n", r == a ? "yes" : "no", verdict(!strcmp(a, b)));
		free(a);
		free(b);
	}
	return (0);
}
