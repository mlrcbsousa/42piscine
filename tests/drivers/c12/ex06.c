#include "../driver.h"

#include "ft_list.h"

/* Given with the exercises after the first. */
__attribute__((weak)) t_list	*ft_create_elem(void *data)
{
	t_list	*e = malloc(sizeof(t_list));

	e->data = data;
	e->next = NULL;
	return (e);
}

__attribute__((unused)) static t_list	*from(int n, char **s)
{
	t_list	*head = NULL, **tail = &head;

	for (int i = 0; i < n; i++)
	{
		*tail = ft_create_elem(s[i]);
		tail = &(*tail)->next;
	}
	return (head);
}

__attribute__((unused)) static void	print(const char *label, t_list *l)
{
	printf("%s[", label);
	for (t_list *e = l; e; e = e->next)
		printf(e == l ? "%s" : ", %s", (char *)e->data);
	printf("]\n");
}

__attribute__((unused)) static void	release(t_list *l)
{
	while (l)
	{
		t_list	*n = l->next;

		free(l);
		l = n;
	}
}

void	ft_list_clear(t_list *begin_list, void (*free_fct)(void *));

static void	free_and_say(void *data)
{
	printf("free %s\n", (char *)data);
	free(data);
}

/* LeakSanitizer fails the run if anything is left */
int	main(int argc, char **argv)
{
	INPUTS("one", "two", "three");
	t_list	*l = NULL, **tail = &l;

	for (int i = 0; i < n_in; i++)
	{
		*tail = ft_create_elem(strdup(in[i]));
		tail = &(*tail)->next;
	}
	ft_list_clear(l, free_and_say);
	ft_list_clear(NULL, free_and_say);
	printf("cleared\n");
	return (0);
}
